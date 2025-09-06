export interface VPNServer {
  id: string;
  name: string;
  country: string;
  countryCode: string;
  flag: string;
  ping: number;
  load: number;
  premium: boolean;
}

export interface ConnectionState {
  isConnected: boolean;
  currentServer: VPNServer | null;
  connectionStrength: number;
  ipAddress: string;
  bytesReceived: number;
  bytesSent: number;
  connectionTime: number;
}

export type Theme = 'light' | 'dark';