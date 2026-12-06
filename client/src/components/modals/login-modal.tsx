import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSwitchToSignup: () => void;
}

export default function LoginModal({ isOpen, onClose, onSwitchToSignup }: LoginModalProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const loginMutation = useMutation({
    mutationFn: async () => {
      const response = await apiRequest("POST", "/api/auth/login", { email, password });
      return response.json();
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["/api/auth/me"] });
      toast({ title: "Signed in", description: "Welcome back to The Portal." });
      setPassword("");
      onClose();
    },
    onError: () => {
      toast({
        title: "Sign-in failed",
        description: "Check your email and password, then try again.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    loginMutation.mutate();
  };

  return (
    <Dialog
      open={isOpen}
      onOpenChange={(open) => {
        if (!open) onClose();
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

          <Button
            type="submit"
            disabled={loginMutation.isPending}
            className="w-full bg-gradient-to-r from-purple-500 to-blue-500"
          >
            {loginMutation.isPending ? "Signing in…" : "Log in"}
          </Button>
        </form>

        <p className="text-sm text-center text-gray-300">
          New to The Portal?{" "}
          <button
            type="button"
            onClick={onSwitchToSignup}
            className="text-cyan-400 underline underline-offset-4 hover:text-cyan-300"
          >
            Create an account
          </button>
        </p>
      </DialogContent>
    </Dialog>
  );
}
