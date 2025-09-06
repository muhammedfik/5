import { VPNServer } from '@/types/vpn';

export const vpnServers: VPNServer[] = [
  {
    id: 'usa',
    name: 'New York',
    country: 'United States',
    countryCode: 'US',
    flag: '🇺🇸',
    ping: 25,
    load: 45,
    premium: false,
  },
  {
    id: 'germany',
    name: 'Berlin',
    country: 'Germany',
    countryCode: 'DE',
    flag: '🇩🇪',
    ping: 35,
    load: 32,
    premium: false,
  },
  {
    id: 'france',
    name: 'Paris',
    country: 'France',
    countryCode: 'FR',
    flag: '🇫🇷',
    ping: 28,
    load: 58,
    premium: false,
  },
  {
    id: 'uk',
    name: 'London',
    country: 'United Kingdom',
    countryCode: 'GB',
    flag: '🇬🇧',
    ping: 22,
    load: 41,
    premium: true,
  },
  {
    id: 'japan',
    name: 'Tokyo',
    country: 'Japan',
    countryCode: 'JP',
    flag: '🇯🇵',
    ping: 120,
    load: 28,
    premium: true,
  },
];

export const generateRandomIP = (): string => {
  const segments = Array.from({ length: 4 }, () => Math.floor(Math.random() * 255));
  return segments.join('.');
};

export const formatBytes = (bytes: number): string => {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

export const formatTime = (seconds: number): string => {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;
  
  if (hours > 0) {
    return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }
  return `${minutes}:${secs.toString().padStart(2, '0')}`;
};

export const getConnectionStrength = (ping: number): number => {
  if (ping < 30) return 5;
  if (ping < 60) return 4;
  if (ping < 100) return 3;
  if (ping < 150) return 2;
  return 1;
};