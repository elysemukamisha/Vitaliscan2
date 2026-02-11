import { useState, useEffect, useRef, useCallback } from 'react';
import { GoogleGenAI, LiveServerMessage, Modality } from '@google/genai';
import { SYSTEM_INSTRUCTION } from '../constants';
import { createPcmBlob, decodeAudioData, base64ToUint8Array } from '../utils/audioUtils';

export function useGeminiLive() {
  const [isConnected, setIsConnected] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  // Audio Contexts
  const inputAudioContextRef = useRef<AudioContext | null>(null);
  const outputAudioContextRef = useRef<AudioContext | null>(null);
  
  // Stream & Processor references
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const scriptProcessorRef = useRef<ScriptProcessorNode | null>(null);
  const sourceNodeRef = useRef<MediaStreamAudioSourceNode | null>(null);
  
  // Playback references
  const nextStartTimeRef = useRef<number>(0);
  const activeSourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());
  
  // Gemini Session
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const sessionPromiseRef = useRef<Promise<any> | null>(null);
  const currentSessionRef = useRef<any>(null); // To store the resolved session for closure cleanup

  const disconnect = useCallback(async () => {
    // Close session
    if (currentSessionRef.current) {
        // There isn't a documented close() method on the session object in the provided types,
        // but typically we stop sending data. Ideally, we would close the client if possible.
        // For now, we clear the reference.
        currentSessionRef.current = null;
    }
    sessionPromiseRef.current = null;

    // Stop Microphone
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach(track => track.stop());
      mediaStreamRef.current = null;
    }
    
    // Disconnect Input Audio Nodes
    if (sourceNodeRef.current) {
      sourceNodeRef.current.disconnect();
      sourceNodeRef.current = null;
    }
    if (scriptProcessorRef.current) {
      scriptProcessorRef.current.disconnect();
      scriptProcessorRef.current = null;
    }

    // Close Audio Contexts
    if (inputAudioContextRef.current && inputAudioContextRef.current.state !== 'closed') {
      await inputAudioContextRef.current.close();
      inputAudioContextRef.current = null;
    }
    if (outputAudioContextRef.current && outputAudioContextRef.current.state !== 'closed') {
      await outputAudioContextRef.current.close();
      outputAudioContextRef.current = null;
    }

    // Stop active audio sources
    activeSourcesRef.current.forEach(source => {
        try { source.stop(); } catch (e) { /* ignore */ }
    });
    activeSourcesRef.current.clear();
    nextStartTimeRef.current = 0;

    setIsConnected(false);
    setIsSpeaking(false);
  }, []);

  const connect = useCallback(async () => {
    if (!process.env.API_KEY) {
      setError("API Key not found");
      return;
    }

    try {
      setError(null);
      // Initialize Audio Contexts
      inputAudioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
      outputAudioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });

      // Get Microphone Stream
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaStreamRef.current = stream;

      // Initialize Gemini Client
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      const config = {
        model: 'gemini-2.5-flash-native-audio-preview-12-2025',
        config: {
          responseModalities: [Modality.AUDIO],
          systemInstruction: SYSTEM_INSTRUCTION,
          speechConfig: {
            voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Kore' } },
          },
        },
      };

      const callbacks = {
        onopen: async () => {
          console.log("Gemini Live Connected");
          setIsConnected(true);

          if (!inputAudioContextRef.current || !mediaStreamRef.current) return;

          // Setup Audio Input Processing
          const source = inputAudioContextRef.current.createMediaStreamSource(mediaStreamRef.current);
          sourceNodeRef.current = source;
          
          const processor = inputAudioContextRef.current.createScriptProcessor(4096, 1, 1);
          scriptProcessorRef.current = processor;

          processor.onaudioprocess = (e) => {
            if (!sessionPromiseRef.current) return;
            
            const inputData = e.inputBuffer.getChannelData(0);
            const pcmBlob = createPcmBlob(inputData);
            
            sessionPromiseRef.current.then(session => {
              session.sendRealtimeInput({ media: pcmBlob });
            }).catch(err => console.error("Error sending audio:", err));
          };

          source.connect(processor);
          processor.connect(inputAudioContextRef.current.destination);
        },
        onmessage: async (message: LiveServerMessage) => {
           // Handle Audio Output
           const base64Audio = message.serverContent?.modelTurn?.parts?.[0]?.inlineData?.data;
           if (base64Audio && outputAudioContextRef.current) {
             try {
                const ctx = outputAudioContextRef.current;
                nextStartTimeRef.current = Math.max(nextStartTimeRef.current, ctx.currentTime);
                
                const audioBuffer = await decodeAudioData(
                    base64ToUint8Array(base64Audio),
                    ctx,
                    24000,
                    1
                );
                
                const source = ctx.createBufferSource();
                source.buffer = audioBuffer;
                const gain = ctx.createGain();
                gain.gain.value = 1.2; // Slight boost
                source.connect(gain);
                gain.connect(ctx.destination);
                
                source.onended = () => {
                    activeSourcesRef.current.delete(source);
                    if (activeSourcesRef.current.size === 0) {
                        setIsSpeaking(false);
                    }
                };
                
                activeSourcesRef.current.add(source);
                setIsSpeaking(true);
                source.start(nextStartTimeRef.current);
                nextStartTimeRef.current += audioBuffer.duration;

             } catch (err) {
                 console.error("Audio decode error:", err);
             }
           }

           // Handle Interruptions
           if (message.serverContent?.interrupted) {
             console.log("Interrupted by user");
             activeSourcesRef.current.forEach(s => {
                 try { s.stop(); } catch (e) { /* ignore */ }
             });
             activeSourcesRef.current.clear();
             nextStartTimeRef.current = 0;
             setIsSpeaking(false);
           }
        },
        onclose: () => {
            console.log("Gemini Live Closed");
            disconnect();
        },
        onerror: (err: any) => {
            console.error("Gemini Live Error:", err);
            setError("Connection error occurred.");
            disconnect();
        }
      };

      // Connect
      sessionPromiseRef.current = ai.live.connect({ ...config, callbacks });
      sessionPromiseRef.current.then(session => {
          currentSessionRef.current = session;
      });

    } catch (err) {
      console.error("Setup failed", err);
      setError("Failed to access microphone or connect.");
      disconnect();
    }
  }, [disconnect]);

  return { connect, disconnect, isConnected, isSpeaking, error };
}
