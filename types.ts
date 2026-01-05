export enum AlertSeverity {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
  CRITICAL = 'CRITICAL'
}

export enum AlertStatus {
  NEW = 'NEW',
  UNDER_REVIEW = 'UNDER_REVIEW',
  CONFIRMED = 'CONFIRMED',
  DISMISSED = 'DISMISSED',
  ESCALATED = 'ESCALATED'
}

export enum CameraStatus {
  ONLINE = 'ONLINE',
  OFFLINE = 'OFFLINE',
  MAINTENANCE = 'MAINTENANCE'
}

export interface Camera {
  id: string;
  name: string;
  location: string;
  status: CameraStatus;
  coordinates: { x: number; y: number }; // Relative coordinates for the map
  zone: string;
}

export interface Alert {
  id: string;
  cameraId: string;
  timestamp: string; // ISO string
  type: string; // e.g., 'Loitering', 'Unattended Object', 'Restricted Entry'
  severity: AlertSeverity;
  status: AlertStatus;
  thumbnailUrl: string; // Placeholder URL
  description: string;
  detectedObjects: string[];
}

export interface Case {
  id: string;
  alertId: string;
  createdNoted: string;
  officerId: string;
  status: AlertStatus;
  aiSummary?: string;
  timestamp: string;
  tags: string[];
}

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  action: string;
  user: string;
  details: string;
  hash: string; // Simulated tamper-evident hash
}

export interface User {
  id: string;
  name: string;
  role: 'OFFICER' | 'ADMIN' | 'AUDITOR';
  badgeNumber: string;
}