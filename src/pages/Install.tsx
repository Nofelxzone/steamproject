import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Bell, Download, Smartphone } from "lucide-react";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

const Install = () => {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstallable, setIsInstallable] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
      setIsInstallable(true);
    };

    window.addEventListener('beforeinstallprompt', handler);

    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const handleInstallClick = async () => {
    if (!deferredPrompt) {
      toast({
        title: "Already Installed",
        description: "This app is already installed on your device or installation is not available.",
      });
      return;
    }

    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    
    if (outcome === 'accepted') {
      toast({
        title: "Success!",
        description: "Notice Board has been installed to your home screen.",
      });
      setDeferredPrompt(null);
      setIsInstallable(false);
    }
  };

  const requestNotificationPermission = async () => {
    if (!('Notification' in window)) {
      toast({
        title: "Not Supported",
        description: "Your browser doesn't support notifications.",
        variant: "destructive",
      });
      return;
    }

    const permission = await Notification.requestPermission();
    
    if (permission === 'granted') {
      toast({
        title: "Notifications Enabled!",
        description: "You'll now receive updates about new notices.",
      });
      
      // Show a test notification
      new Notification('Notice Board', {
        body: 'You will receive notifications for new notices!',
        icon: '/icon-192.png',
      });
    } else {
      toast({
        title: "Permission Denied",
        description: "You won't receive notifications. You can enable them later in settings.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 py-12 px-4">
      <div className="max-w-2xl mx-auto space-y-8">
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold text-foreground">Install Notice Board</h1>
          <p className="text-muted-foreground text-lg">
            Get instant access to all notices right from your home screen
          </p>
        </div>

        <Card className="p-8 space-y-6">
          <div className="flex items-start gap-4">
            <Smartphone className="w-8 h-8 text-primary flex-shrink-0 mt-1" />
            <div className="space-y-2">
              <h2 className="text-2xl font-semibold">Install to Home Screen</h2>
              <p className="text-muted-foreground">
                Add Notice Board to your phone's home screen for quick access. Works like a native app!
              </p>
              {isInstallable ? (
                <Button onClick={handleInstallClick} className="mt-4" size="lg">
                  <Download className="w-4 h-4 mr-2" />
                  Install App
                </Button>
              ) : (
                <div className="mt-4 space-y-2">
                  <p className="text-sm text-muted-foreground font-medium">Manual Installation:</p>
                  <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
                    <li><strong>iPhone:</strong> Tap Share → Add to Home Screen</li>
                    <li><strong>Android:</strong> Tap Menu (⋮) → Install app or Add to Home screen</li>
                  </ul>
                </div>
              )}
            </div>
          </div>
        </Card>

        <Card className="p-8 space-y-6">
          <div className="flex items-start gap-4">
            <Bell className="w-8 h-8 text-primary flex-shrink-0 mt-1" />
            <div className="space-y-2">
              <h2 className="text-2xl font-semibold">Enable Notifications</h2>
              <p className="text-muted-foreground">
                Get notified instantly when new events, announcements, or assignments are posted.
              </p>
              <Button onClick={requestNotificationPermission} className="mt-4" size="lg" variant="secondary">
                <Bell className="w-4 h-4 mr-2" />
                Enable Notifications
              </Button>
            </div>
          </div>
        </Card>

        <div className="text-center">
          <Button variant="outline" onClick={() => window.location.href = '/'}>
            Back to Notice Board
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Install;
