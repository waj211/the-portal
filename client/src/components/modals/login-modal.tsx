import { useEffect, useRef, useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { loadTurnstile } from "@/lib/turnstile";

interface LoginError extends Error {
  captchaRequired?: boolean;
}

interface CaptchaConfig {
  enabled?: unknown;
  siteKey?: unknown;
}

export default function LoginModal({
  isOpen,
  onClose,
  onSwitchToSignup,
}: {
  isOpen: boolean;
  onClose: () => void;
  onSwitchToSignup: () => void;
}) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [captchaRequired, setCaptchaRequired] = useState(false);
  const [captchaSiteKey, setCaptchaSiteKey] = useState<string | null>(null);
  const [captchaToken, setCaptchaToken] = useState("");
  const [captchaError, setCaptchaError] = useState("");
  const [captchaLoading, setCaptchaLoading] = useState(false);
  const captchaContainerRef = useRef<HTMLDivElement>(null);
  const captchaWidgetIdRef = useRef<string | null>(null);
  const queryClient = useQueryClient();
  const { toast } = useToast();

  useEffect(() => {
    if (!isOpen || !captchaRequired) return;

    let cancelled = false;
    setCaptchaLoading(true);
    setCaptchaError("");
    fetch("/api/captcha/config", { cache: "no-store" })
      .then(async (response) => {
        if (!response.ok) throw new Error("Security settings could not be loaded.");
        const config = (await response.json()) as CaptchaConfig;
        if (
          config.enabled !== true ||
          typeof config.siteKey !== "string" ||
          !config.siteKey.trim()
        ) {
          throw new Error("Login verification is unavailable. Please try again later.");
        }
        if (!cancelled) setCaptchaSiteKey(config.siteKey);
      })
      .catch((error: unknown) => {
        if (!cancelled) {
          setCaptchaError(error instanceof Error ? error.message : "Login verification is unavailable.");
        }
      })
      .finally(() => {
        if (!cancelled) setCaptchaLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [isOpen, captchaRequired]);

  useEffect(() => {
    if (!isOpen || !captchaRequired || !captchaSiteKey || !captchaContainerRef.current) return;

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
  }, [isOpen, captchaRequired, captchaSiteKey]);

  const loginMutation = useMutation({
    mutationFn: async () => {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          email,
          password,
          ...(captchaRequired ? { captchaToken } : {}),
        }),
      });
      const body = (await response.json().catch(() => ({}))) as {
        message?: string;
        captchaRequired?: boolean;
      };
      if (!response.ok) {
        const error = new Error(body.message || "Unable to sign in.") as LoginError;
        error.captchaRequired = body.captchaRequired === true;
        throw error;
      }
      return body;
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["/api/auth/me"] });
      toast({ title: "Signed in", description: "Welcome back to The Portal." });
      setPassword("");
      setCaptchaRequired(false);
      setCaptchaSiteKey(null);
      setCaptchaToken("");
      onClose();
    },
    onError: (error: Error) => {
      const loginError = error as LoginError;
      if (loginError.captchaRequired) {
        setCaptchaRequired(true);
        setCaptchaToken("");
        if (captchaWidgetIdRef.current && window.turnstile) {
          window.turnstile.reset(captchaWidgetIdRef.current);
        }
      }
      toast({
        title: "Sign-in failed",
        description: loginError.message || "Check your email and password, then try again.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (captchaRequired && (!captchaToken || captchaLoading || captchaError)) {
      toast({
        title: "Security check required",
        description: captchaError || "Complete the security check before signing in.",
        variant: "destructive",
      });
      return;
    }
    loginMutation.mutate();
  };

  const handleClose = () => {
    setCaptchaRequired(false);
    setCaptchaSiteKey(null);
    setCaptchaToken("");
    setCaptchaError("");
    onClose();
  };

  return (
    <Dialog
      open={isOpen}
      onOpenChange={(open) => {
        if (!open) handleClose();
      }}
    >
      <DialogContent className="glassmorphism border-2 border-purple-500/30 max-w-md">
        <DialogHeader>
          <DialogTitle className="font-orbitron font-bold text-2xl text-center">
            Log in to The Portal
          </DialogTitle>
          <DialogDescription className="text-center text-gray-300">
            Sign in with your email and password.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <div className="space-y-2">
            <Label htmlFor="login-email">Email</Label>
            <Input
              id="login-email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@example.com"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="login-password">Password</Label>
            <Input
              id="login-password"
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Enter your password"
            />
          </div>

          {captchaRequired && (
            <div className="glassmorphism p-4 rounded-lg space-y-2">
              <p className="font-medium">Additional security check</p>
              {captchaLoading ? (
                <p className="text-sm text-gray-400">Loading security check…</p>
              ) : captchaError ? (
                <p role="alert" className="text-sm text-red-400">{captchaError}</p>
              ) : (
                <>
                  <div ref={captchaContainerRef} />
                  {captchaToken && (
                    <p role="status" className="text-sm text-green-400">Verification complete.</p>
                  )}
                </>
              )}
            </div>
          )}

          <Button
            type="submit"
            disabled={loginMutation.isPending || captchaLoading}
            className="w-full bg-gradient-to-r from-purple-500 to-blue-500"
          >
            {loginMutation.isPending ? "Signing in…" : "Log in"}
          </Button>
        </form>

        <p className="text-sm text-center text-gray-300">
          New to The Portal?{" "}
          <button
            type="button"
            onClick={() => {
              handleClose();
              onSwitchToSignup();
            }}
            className="text-cyan-400 underline underline-offset-4 hover:text-cyan-300"
          >
            Create an account
          </button>
        </p>
      </DialogContent>
    </Dialog>
  );
}
