import React from 'react';
import { Check, Crown, Zap } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { VPNServer } from '@/types/vpn';
import { getConnectionStrength } from '@/lib/vpn-utils';

interface ServerListProps {
  servers: VPNServer[];
  selectedServer: VPNServer | null;
  onServerSelect: (server: VPNServer) => void;
  isConnected: boolean;
}

export const ServerList: React.FC<ServerListProps> = ({
  servers,
  selectedServer,
  onServerSelect,
  isConnected,
}) => {
  const getLoadColor = (load: number) => {
    if (load < 30) return 'text-green-500';
    if (load < 70) return 'text-yellow-500';
    return 'text-red-500';
  };

  const getStrengthBars = (ping: number) => {
    const strength = getConnectionStrength(ping);
    return Array.from({ length: 3 }, (_, i) => (
      <div
        key={i}
        className={`h-1 w-1 rounded-full ${
          i < strength - 2
            ? 'bg-green-500'
            : 'bg-gray-300 dark:bg-gray-600'
        }`}
      />
    ));
  };

  return (
    <div className="space-y-3">
      <h3 className="text-lg font-semibold mb-4">Select Server Location</h3>
      {servers.map((server) => (
        <Card
          key={server.id}
          className={`cursor-pointer transition-all duration-200 hover:shadow-md ${
            selectedServer?.id === server.id
              ? 'ring-2 ring-primary bg-primary/5'
              : 'hover:bg-muted/50'
          }`}
          onClick={() => onServerSelect(server)}
        >
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <span className="text-2xl">{server.flag}</span>
                <div>
                  <div className="flex items-center space-x-2">
                    <h4 className="font-medium">{server.name}</h4>
                    {server.premium && (
                      <Crown className="h-4 w-4 text-yellow-500" />
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground">{server.country}</p>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                {/* Signal Strength */}
                <div className="flex flex-col items-center space-y-1">
                  <div className="flex space-x-0.5">
                    {getStrengthBars(server.ping)}
                  </div>
                  <span className="text-xs text-muted-foreground">{server.ping}ms</span>
                </div>

                {/* Server Load */}
                <div className="text-center">
                  <div className={`text-sm font-medium ${getLoadColor(server.load)}`}>
                    {server.load}%
                  </div>
                  <div className="text-xs text-muted-foreground">Load</div>
                </div>

                {/* Selection Indicator */}
                {selectedServer?.id === server.id && (
                  <div className="flex items-center">
                    {isConnected ? (
                      <Badge variant="default" className="text-xs">
                        <Zap className="h-3 w-3 mr-1" />
                        Connected
                      </Badge>
                    ) : (
                      <Check className="h-5 w-5 text-primary" />
                    )}
                  </div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};