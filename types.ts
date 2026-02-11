export interface LabResult {
  id: string;
  name: string;
  value: string;
  unit: string;
  status: 'Normal' | 'High' | 'Low' | 'Critical';
  date: string;
  description: string;
}

export interface Metric {
  name: string;
  value: number;
  max: number;
  unit: string;
  color: string;
}

export interface BodyPart {
  id: string;
  name: string;
  status: 'Healthy' | 'Attention' | 'Critical';
  details: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

// Audio Types
export interface AudioConfig {
  sampleRate: number;
}
