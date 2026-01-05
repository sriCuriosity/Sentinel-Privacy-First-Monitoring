import { Alert, AlertSeverity, AlertStatus, Camera, CameraStatus, User } from './types';

export const CURRENT_USER: User = {
  id: 'usr-8821',
  name: 'Ofc. J. Doe',
  role: 'OFFICER',
  badgeNumber: 'GOV-8821-X'
};

export const MOCK_CAMERAS: Camera[] = [
  { id: 'CAM-001', name: 'North Gate Entry', location: 'Sector 1', status: CameraStatus.ONLINE, coordinates: { x: 20, y: 30 }, zone: 'Public' },
  { id: 'CAM-002', name: 'Plaza West', location: 'Sector 1', status: CameraStatus.ONLINE, coordinates: { x: 45, y: 35 }, zone: 'Public' },
  { id: 'CAM-003', name: 'Metro Station B', location: 'Transit Hub', status: CameraStatus.MAINTENANCE, coordinates: { x: 70, y: 60 }, zone: 'Transit' },
  { id: 'CAM-004', name: 'Restricted Loading', location: 'Sector 4', status: CameraStatus.ONLINE, coordinates: { x: 30, y: 80 }, zone: 'Restricted' },
  { id: 'CAM-005', name: 'Perimeter Fence', location: 'Sector 9', status: CameraStatus.ONLINE, coordinates: { x: 85, y: 20 }, zone: 'Restricted' },
];

export const INITIAL_ALERTS: Alert[] = [
  {
    id: 'ALT-9921',
    cameraId: 'CAM-004',
    timestamp: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
    type: 'Loitering (Restricted)',
    severity: AlertSeverity.HIGH,
    status: AlertStatus.NEW,
    thumbnailUrl: 'https://picsum.photos/300/200?random=1',
    description: 'Subject detected remaining stationary in restricted loading zone for > 5 minutes.',
    detectedObjects: ['Person', 'Bag']
  },
  {
    id: 'ALT-9922',
    cameraId: 'CAM-001',
    timestamp: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
    type: 'Unattended Object',
    severity: AlertSeverity.MEDIUM,
    status: AlertStatus.UNDER_REVIEW,
    thumbnailUrl: 'https://picsum.photos/300/200?random=2',
    description: 'Bag left unattended near ticket counter.',
    detectedObjects: ['Backpack']
  }
];

export const LEGAL_DISCLAIMER = `
WARNING: SYSTEM IS IN SIMULATION MODE. 
DATA IS SYNTHETIC. DO NOT CONNECT TO LIVE FEEDS WITHOUT SIGNED LEGAL AUTHORIZATION (DPIA-2025-X).
ALL ACTIONS ARE LOGGED.
`;