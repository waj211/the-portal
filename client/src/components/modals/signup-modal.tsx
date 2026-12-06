import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";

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
    captchaVerified: false
  });
  
  const { toast } = useToast();
  const queryClient = useQueryClient();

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
    
    if (step === 3 && (!formData.gdprConsent || !formData.captchaVerified)) {
      toast({
        title: "Verification Required",
        description: "Please confirm your privacy preference and complete the security check.",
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
        onboardingCompleted: false
      });
    } else {
      setStep(step + 1);
    }
  };

  const handleBack = () => {
    setStep(step - 1);
  };

  const mockCaptcha = () => {
    setTimeout(() => {
      setFormData(prev => ({ ...prev, captchaVerified: true }));
      toast({
        title: "CAPTCHA Verified",
        description: "Human verification complete!",
      });
    }, 1000);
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
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">CAPTCHA Verification</p>
                    <p className="text-sm text-gray-400">Verify you're human</p>
                  </div>
                  {formData.captchaVerified ? (
                    <div className="flex items-center text-green-400">
                      <i className="fas fa-check-circle mr-2"></i>
                      Verified
                    </div>
                  ) : (
                    <Button onClick={mockCaptcha} size="sm" variant="outline">
                      <i className="fas fa-robot mr-2"></i>
                      Verify
                    </Button>
                  )}
                </div>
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
