import { LabResult, Metric, BodyPart } from './types';

export const LAB_RESULTS: LabResult[] = [
  { id: '1', name: 'Adenine', value: '4.2', unit: 'mmol/L', status: 'Normal', date: '2023-10-24', description: 'Nucleobase functioning as energy source.' },
  { id: '2', name: 'Thymine', value: '1.8', unit: 'mmol/L', status: 'Low', date: '2023-10-24', description: 'Pyrimidine nucleobase in DNA.' },
  { id: '3', name: 'Cytosine', value: '3.5', unit: 'mmol/L', status: 'Normal', date: '2023-10-24', description: 'Important for DNA and RNA regulation.' },
  { id: '4', name: 'Hemoglobin', value: '13.2', unit: 'g/dL', status: 'Normal', date: '2023-10-24', description: 'Protein in red blood cells that carries oxygen.' },
  { id: '5', name: 'LDL Cholesterol', value: '160', unit: 'mg/dL', status: 'High', date: '2023-10-24', description: 'Low-density lipoprotein, often called bad cholesterol.' },
  { id: '6', name: 'Hepatitis B', value: 'Negative', unit: '', status: 'Normal', date: '2023-10-24', description: 'Viral infection screening.' },
];

export const VITAL_METRICS: Metric[] = [
  { name: 'HbA1c', value: 97, max: 100, unit: '%', color: '#00f0ff' }, // Normalized for gauge
  { name: 'LDL Level', value: 76, max: 100, unit: 'mg', color: '#ff0055' },
  { name: 'Hep B Index', value: 63, max: 100, unit: '', color: '#00f0ff' },
  { name: 'Antibodies', value: 63, max: 100, unit: 'IU', color: '#00f0ff' },
];

export const BODY_PARTS: BodyPart[] = [
  { id: 'head', name: 'Brain / Head', status: 'Healthy', details: 'Cognitive functions optimal. No anomalies detected in cranial scan.' },
  { id: 'chest', name: 'Chest / Lungs', status: 'Attention', details: 'Mild respiratory inflammation detected. O2 saturation at 96%.' },
  { id: 'abdomen', name: 'Abdomen / Liver', status: 'Healthy', details: 'Liver enzymes normal. Digestive tract clear.' },
  { id: 'legs', name: 'Legs / Muscular', status: 'Healthy', details: 'Muscle density normal. No skeletal fractures.' },
];

export const SYSTEM_INSTRUCTION = `
You are an advanced medical AI assistant named "Health Scanner". 
You are speaking to a patient who is looking at a futuristic dashboard of their health data.
Here is the patient's current data:
- Overall Health Index: 82% (Good)
- HbA1c: 5.7% (Normal)
- LDL Cholesterol: 160 mg/dL (High - Needs attention)
- Hepatitis B: Negative (Good)
- Recent Lab Results: Adenine (Normal), Thymine (Low), Cytosine (Normal).
- Body Scan: Chest area shows mild inflammation, other areas healthy.

Your goal is to explain these results simply, reassuringly, but professionally.
If the user asks about "Thymine" or "LDL", explain what it is and suggest lifestyle changes (diet, exercise) briefly.
Keep your responses concise and conversational.
Do not give definitive medical diagnoses; always suggest consulting a real doctor for serious concerns.
Voice tone: Professional, calm, slightly robotic but friendly.
`;
