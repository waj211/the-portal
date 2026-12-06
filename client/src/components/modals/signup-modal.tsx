import { useEffect, useRef, useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { loadTurnstile } from "@/lib/turnstile";

interface SignupModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SignupModal({ isOpen, onClose }: SignupModalProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    role: "",
    gdprConsent: false,
    website: "",
  });
  const captchaContainerRef = useRef<HTMLDivElement>(null);
  const captchaWidgetIdRef = useRef<string | null>(null);
  const [captchaSiteKey, setCaptchaSiteKey] = useState<string | null>(null);
  const [captchaEnabled, setCaptchaEnabled] = useState(false);
  const [captchaConfigLoaded, setCaptchaConfigLoaded] = useState(false);
  const [captchaToken, setCaptchaToken] = useState("");
  const [captchaError, setCaptchaError] = useState("");
  
  const { toast } = useToast();
  const queryClient = useQueryClient();

  useEffect(() => {
    if (!isOpen || step !== 3) return;

    let cancelled = false;
    setCaptchaSiteKey(null);
    setCaptchaEnabled(false);
    setCaptchaConfigLoaded(false);
    setCaptchaToken("");
    setCaptchaError("");

    fetch("/api/captcha/config", { cache: "no-store" })
      .then(async (response) => {
        if (!response.ok) throw new Error("Captcha configuration is unavailable.");
        const config = (await response.json()) as { enabled?: unknown; siteKey?: unknown };
        if (typeof config.enabled !== "boolean") {
          throw new Error("Security verification settings are unavailable.");
        }
        if (config.enabled) {
          if (typeof config.siteKey !== "string" || !config.siteKey.trim()) {
            throw new Error("Security verification settings are unavailable.");
          }
          if (!cancelled) {
            setCaptchaEnabled(true);
            setCaptchaSiteKey(config.siteKey);
          }
        } else if (!cancelled) {
          setCaptchaEnabled(false);
          setCaptchaSiteKey(null);
        }
      })
      .catch(() => {
        if (!cancelled) setCaptchaError("Security settings could not be loaded. Please try again.");
      })
      .finally(() => {
        if (!cancelled) setCaptchaConfigLoaded(true);
      });

    return () => {
      cancelled = true;
    };
  }, [isOpen, step]);

  useEffect(() => {
    if (!isOpen || step !== 3 || !captchaEnabled || !captchaSiteKey || !captchaContainerRef.current) return;

    let cancelled = false;
    setCaptchaError("");
    loadTurnstile()
      .then((turnstile) => {
        if (cancelled || !captchaContainerRef.current) return;
        captchaWidgetIdRef.current = turnstile.render(captchaContainerRef.current, {
          sitekey: captchaSiteKey,
          callback: (token) => {
            setCaptchaToken(token);
            setCaptchaError("");
          },
          "expired-callback": () => {
            setCaptchaToken("");
            setCaptchaError("The security check expired. Please complete it again.");
          },
          "error-callback": () => {
            setCaptchaToken("");
            setCaptchaError("The security check could not be completed. Please try again.");
          },
        });
      })
      .catch(() => {
        if (!cancelled) setCaptchaError("Security verification could not be loaded. Please try again.");
      });

    return () => {
      cancelled = true;
      if (captchaWidgetIdRef.current && window.turnstile) {
        window.turnstile.remove(captchaWidgetIdRef.current);
        captchaWidgetIdRef.current = null;
      }
      setCaptchaToken("");
    };
  }, [isOpen, step, captchaEnabled, captchaSiteKey]);

  const createUserMutation = useMutation({
    mutationFn: async (userData: any) => {
      const response = await apiRequest("POST", "/api/users", userData);
      return response.json();
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["/api/auth/me"] });
      toast({
        title: "Account Created",
        description: "Welcome to The Portal! Your onboarding journey begins now.",
      });
      setStep(4); // Final success step
    },
    onError: (error: any) => {
      setCaptchaToken("");
      if (captchaWidgetIdRef.current && window.turnstile) {
        window.turnstile.reset(captchaWidgetIdRef.current);
      }
      toast({
        title: "Registration Failed",
        description: error.message || "Please try again later.",
        variant: "destructive",
      });
    },
  });

  const handleNext = () => {
    if (step === 1 && (!formData.username || !formData.email || !formData.password)) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }
    
    if (step === 2 && !formData.role) {
      toast({
        title: "Role Selection Required",
        description: "Please select your role to continue.",
        variant: "destructive",
      });
      return;
    }
    
    if (
      step === 3 &&
      (!formData.gdprConsent ||
        !captchaConfigLoaded ||
        Boolean(captchaError) ||
        (captchaEnabled && !captchaToken))
    ) {
      toast({
        title: "Verification Required",
        description: "Please confirm your privacy preference and complete any required security check.",
        variant: "destructive",
      });
      return;
    }

    if (step === 3) {
      // Submit registration
      createUserMutation.mutate({
        username: formData.username,
        email: formData.email,
        password: formData.password,
        role: formData.role,
        onboardingCompleted: false,
        captchaToken: captchaEnabled ? captchaToken : undefined,
        website: formData.website,
      });
    } else {
      setStep(step + 1);
    }
  };

  const handleBack = () => {
    setStep(step - 1);
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="username">Username</Label>
              <Input
                id="username"
                value={formData.username}
                onChange={(e) => setFormData(prev => ({ ...prev, username: e.target.value }))}
                placeholder="Choose your portal identity"
                className="glassmorphism"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                placeholder="your@email.com"
                className="glassmorphism"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                value={formData.password}
                onChange={(e) => setFormData(prev => ({ ...prev, password: e.target.value }))}
                placeholder="Create a secure password"
                className="glassmorphism"
              />
            </div>
            <div aria-hidden="true" className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden">
              <Label htmlFor="signup-website">Leave this field empty</Label>
              <Input
                id="signup-website"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={formData.website}
                onChange={(event) => setFormData((prev) => ({ ...prev, website: event.target.value }))}
              />
            </div>
          </div>
        );
        
      case 2:
        return (
          <div className="space-y-4">
            <div className="text-center mb-6">
              <h3 className="font-orbitron font-bold text-xl mb-2">Pick Your Role</h3>
              <p className="text-gray-400">Choose your primary focus on The Portal</p>
            </div>
            
            <Select value={formData.role} onValueChange={(value) => setFormData(prev => ({ ...prev, role: value }))}>
              <SelectTrigger className="glassmorphism">
                <SelectValue placeholder="Select your role" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="creator">
                  <div className="flex items-center space-x-2">
                    <i className="fas fa-palette text-blue-500"></i>
                    <span>Creator • Developer • Investor • Hybrid</span>
                  </div>
                </SelectItem>
                <SelectItem value="developer">
                  <div className="flex items-center space-x-2">
                    <i className="fas fa-code text-purple-500"></i>
                    <span>Developer • Build integrations</span>
                  </div>
                </SelectItem>
                <SelectItem value="investor">
                  <div className="flex items-center space-x-2">
                    <i className="fas fa-gem text-cyan-400"></i>
                    <span>Investor • Track digital assets</span>
                  </div>
                </SelectItem>
              </SelectContent>
            </Select>
          </div>
        );
        
      case 3:
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <h3 className="font-orbitron font-bold text-xl mb-2">Final Verification</h3>
              <p className="text-gray-400">Confirm your privacy preference and complete security verification</p>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <Checkbox 
                  id="gdpr-consent"
                  checked={formData.gdprConsent}
                  onCheckedChange={(checked) => setFormData(prev => ({ ...prev, gdprConsent: checked as boolean }))}
                />
                <div className="text-sm">
                  <Label htmlFor="gdpr-consent" className="font-medium">
                    I consent to the data processing described for this prototype
                  </Label>
                  <p className="text-gray-400 mt-1">
                    Privacy practices are being finalized. This interface is designed with privacy principles in mind.
                  </p>
                </div>
              </div>
              
              <div className="glassmorphism p-4 rounded-lg">
                <p className="font-medium mb-2">Security Verification</p>
                {!captchaConfigLoaded ? (
                  <p className="text-sm text-gray-400 mt-2">Loading security settings…</p>
                ) : captchaError ? (
                  <p role="alert" className="text-sm text-red-400 mt-2">{captchaError}</p>
                ) : captchaEnabled ? (
                  <>
                    <div ref={captchaContainerRef} />
                    {captchaToken ? (
                      <p role="status" className="text-sm text-green-400 mt-2">Verification complete.</p>
                    ) : (
                      <p className="text-sm text-gray-400 mt-2">Complete the check to continue.</p>
                    )}
                  </>
                ) : (
                  <p className="text-sm text-gray-400 mt-2">
                    Turnstile is not configured. Signups are limited to three per hour per IP address.
                  </p>
                )}
              </div>
            </div>
          </div>
        );
        
      case 4:
        return (
          <div className="text-center space-y-6">
            <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-r from-green-400 to-blue-500 flex items-center justify-center">
              <i className="fas fa-check text-3xl text-white"></i>
            </div>
            
            <div>
              <h3 className="font-orbitron font-bold text-2xl mb-2">Welcome to The Portal!</h3>
              <p className="text-gray-400">
                Your account has been created. You can now access the full platform experience.
              </p>
            </div>
            
            <Button onClick={onClose} className="bg-gradient-to-r from-cyan-400 to-purple-500">
              <i className="fas fa-rocket mr-2"></i>
              Enter The Portal
            </Button>
          </div>
        );
        
      default:
        return null;
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="glassmorphism border-2 border-purple-500/30 max-w-md">
        <DialogHeader>
          <DialogTitle className="font-orbitron font-bold text-2xl text-center">
            {step === 4 ? "Success!" : `Join The Portal (${step}/4)`}
          </DialogTitle>
        </DialogHeader>
        
        <div className="mt-6">
          {renderStep()}
          
          {step < 4 && (
            <div className="flex justify-between mt-8">
              {step > 1 && (
                <Button onClick={handleBack} variant="outline" className="glassmorphism">
                  <i className="fas fa-arrow-left mr-2"></i>
                  Back
                </Button>
              )}
              
              <Button 
                onClick={handleNext}
                disabled={createUserMutation.isPending}
                className="bg-gradient-to-r from-purple-500 to-blue-500 ml-auto"
              >
                {createUserMutation.isPending ? (
                  <>
                    <i className="fas fa-spinner fa-spin mr-2"></i>
                    Creating...
                  </>
                ) : step === 3 ? (
                  <>
                    <i className="fas fa-rocket mr-2"></i>
                    Create Account
                  </>
                ) : (
                  <>
                    Next
                    <i className="fas fa-arrow-right ml-2"></i>
                  </>
                )}
              </Button>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
