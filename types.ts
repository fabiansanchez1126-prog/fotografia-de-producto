
export interface CapturedImage {
  id: string;
  url: string;
  timestamp: Date;
  name: string;
  size?: number;
}

export interface CameraState {
  isConnected: boolean;
  isCapturing: boolean;
  deviceName: string | null;
  batteryLevel?: number;
  lastError: string | null;
}

export interface AiAdvice {
  lighting: string;
  composition: string;
  settings: string;
}

export enum CameraMode {
  MANUAL = 'Manual',
  APERTURE_PRIORITY = 'Prioridad Apertura',
  SHUTTER_PRIORITY = 'Prioridad Obturador',
  PROGRAM = 'Programa'
}
