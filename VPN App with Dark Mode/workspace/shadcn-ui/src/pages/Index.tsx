import React, { useState, useEffect } from 'react';
import { Power, Settings, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ThemeToggle } from '@/components/ThemeToggle';
import { ConnectionStatus } from '@/components/ConnectionStatus';
import { ServerList } from '@/components/ServerList';
import { ConnectionState, VPNServer } from '@/types/vpn';
import { vpnServers, generateRandomIP } from '@/lib/vpn-utils';

export default function VPNDashboard() {
  const [connectionState, setConnectionState] = useState<ConnectionState>({
    isConnected: false,
    currentServer: null,
    connectionStrength: 0,
    ipAddress: generateRandomIP(),
    bytesReceived: 0,
    bytesSent: 0,
    connectionTime: 0,
  });

  const [selectedServer, setSelectedServer] = useState<VPNServer>(vpnServers[0]);
  const [isConnecting, setIsConnecting] = useState(false);

  // Timer for connection time and data transfer simulation
  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (connectionState.isConnected) {
      interval = setInterval(() => {
        setConnectionState(prev => ({
          ...prev,
          connectionTime: prev.connectionTime + 1,
          bytesReceived: prev.bytesReceived + Math.floor(Math.random() * 1024 * 100),
          bytesSent: prev.bytesSent + Math.floor(Math.random() * 1024 * 50),
        }));
      }, 1000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [connectionState.isConnected]);

  const handleConnect = async () => {
    if (connectionState.isConnected) {
      // Disconnect
      setConnectionState(prev => ({
        ...prev,
        isConnected: false,
        currentServer: null,
        connectionStrength: 0,
        connectionTime: 0,
        bytesReceived: 0,
        bytesSent: 0,
      }));
    } else {
      // Connect
      setIsConnecting(true);
      
      // Simulate connection process
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setConnectionState(prev => ({
        ...prev,
        isConnected: true,
        currentServer: selectedServer,
        connectionStrength: Math.floor(Math.random() * 3) + 3, // 3-5 bars
        ipAddress: generateRandomIP(),
      }));
      
      setIsConnecting(false);
    }
  };

  const handleServerSelect = (server: VPNServer) => {
    setSelectedServer(server);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 transition-colors duration-300">
      <div className="container mx-auto px-4 py-6 max-w-4xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-2">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Globe className="h-6 w-6 text-primary" />
            </div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              SecureVPN Pro
            </h1>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="icon">
              <Settings className="h-4 w-4" />
            </Button>
            <ThemeToggle />
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Connection Panel */}
          <div className="space-y-6">
            <ConnectionStatus connectionState={connectionState} />
            
            {/* Connect Button */}
            <Card>
              <CardContent className="p-6">
                <div className="text-center space-y-4">
                  <Button
                    onClick={handleConnect}
                    disabled={isConnecting}
                    size="lg"
                    className={`w-full h-16 text-lg font-semibold transition-all duration-300 ${
                      connectionState.isConnected
                        ? 'bg-red-500 hover:bg-red-600 text-white'
                        : 'bg-green-500 hover:bg-green-600 text-white'
                    } ${isConnecting ? 'animate-pulse' : 'hover:scale-105'}`}
                  >
                    <Power className="h-6 w-6 mr-2" />
                    {isConnecting
                      ? 'Connecting...'
                      : connectionState.isConnected
                      ? 'Disconnect'
                      : 'Connect'}
                  </Button>
                  
                  {selectedServer && !connectionState.isConnected && (
                    <p className="text-sm text-muted-foreground">
                      Ready to connect to {selectedServer.flag} {selectedServer.name}
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Server Selection */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Globe className="h-5 w-5" />
                <span>Server Locations</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ServerList
                servers={vpnServers}
                selectedServer={selectedServer}
                onServerSelect={handleServerSelect}
                isConnected={connectionState.isConnected}
              />
            </CardContent>
          </Card>
        </div>

        {/* Quick Stats */}
        {connectionState.isConnected && (
          <Card className="mt-6">
            <CardHeader>
              <CardTitle>Connection Statistics</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center p-4 bg-muted/50 rounded-lg">
                  <div className="text-2xl font-bold text-green-500">
                    {connectionState.connectionStrength}/5
                  </div>
                  <div className="text-sm text-muted-foreground">Signal</div>
                </div>
                <div className="text-center p-4 bg-muted/50 rounded-lg">
                  <div className="text-2xl font-bold text-blue-500">
                    {connectionState.currentServer?.ping}ms
                  </div>
                  <div className="text-sm text-muted-foreground">Latency</div>
                </div>
                <div className="text-center p-4 bg-muted/50 rounded-lg">
                  <div className="text-2xl font-bold text-purple-500">
                    {connectionState.currentServer?.load}%
                  </div>
                  <div className="text-sm text-muted-foreground">Server Load</div>
                </div>
                <div className="text-center p-4 bg-muted/50 rounded-lg">
                  <div className="text-2xl font-bold text-orange-500">256-bit</div>
                  <div className="text-sm text-muted-foreground">Encryption</div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}