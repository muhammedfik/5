import React from 'react';
import { Shield, ShieldCheck, Wifi, WifiOff } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ConnectionState } from '@/types/vpn';
import { formatBytes, formatTime } from '@/lib/vpn-utils';

interface ConnectionStatusProps {
  connectionState: ConnectionState;
}

export const ConnectionStatus: React.FC<ConnectionStatusProps> = ({ connectionState }) => {
  const { isConnected, currentServer, connectionStrength, ipAddress, bytesReceived, bytesSent, connectionTime } = connectionState;

  const getStrengthBars = () => {
    return Array.from({ length: 5 }, (_, i) => (
      <div
        key={i}
        className={`h-2 w-1 rounded-full transition-all duration-300 ${
          i < connectionStrength
            ? 'bg-green-500 dark:bg-green-400'
            : 'bg-gray-300 dark:bg-gray-600'
        }`}
      />
    ));
  };

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardContent className="p-6">
        <div className="flex flex-col items-center space-y-4">
          {/* Connection Status Icon */}
          <div className="relative">
            {isConnected ? (
              <ShieldCheck className="h-16 w-16 text-green-500 animate-pulse" />
            ) : (
              <Shield className="h-16 w-16 text-gray-400" />
            )}
            <div className="absolute -bottom-2 -right-2">
              {isConnected ? (
                <Wifi className="h-6 w-6 text-green-500" />
              ) : (
                <WifiOff className="h-6 w-6 text-red-500" />
              )}
            </div>
          </div>

          {/* Status Badge */}
          <Badge variant={isConnected ? "default" : "secondary"} className="text-sm">
            {isConnected ? 'Protected' : 'Unprotected'}
          </Badge>

          {/* Server Info */}
          {isConnected && currentServer && (
            <div className="text-center">
              <p className="text-sm text-muted-foreground">Connected to</p>
              <p className="font-semibold flex items-center gap-2 justify-center">
                <span className="text-2xl">{currentServer.flag}</span>
                {currentServer.name}, {currentServer.country}
              </p>
            </div>
          )}

          {/* IP Address */}
          <div className="text-center">
            <p className="text-sm text-muted-foreground">Your IP</p>
            <p className="font-mono text-sm bg-muted px-3 py-1 rounded">
              {ipAddress}
            </p>
          </div>

          {/* Connection Strength */}
          {isConnected && (
            <div className="flex flex-col items-center space-y-2">
              <p className="text-sm text-muted-foreground">Connection Strength</p>
              <div className="flex space-x-1">
                {getStrengthBars()}
              </div>
            </div>
          )}

          {/* Stats */}
          {isConnected && (
            <div className="grid grid-cols-3 gap-4 w-full text-center">
              <div>
                <p className="text-xs text-muted-foreground">Time</p>
                <p className="font-mono text-sm">{formatTime(connectionTime)}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Downloaded</p>
                <p className="font-mono text-sm">{formatBytes(bytesReceived)}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Uploaded</p>
                <p className="font-mono text-sm">{formatBytes(bytesSent)}</p>
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};