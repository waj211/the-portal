import { useState, type FormEvent } from "react";
import { useMutation } from "@tanstack/react-query";
import InfoPageLayout from "@/components/info-page-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";

const publicContactEmail = "databaseddigital@gmail.com";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const { toast } = useToast();

  const sendMessage = useMutation({
    mutationFn: async () => {
      const response = await apiRequest("POST", "/api/contact", { name, email, message });
      return response.json() as Promise<{ message: string }>;
    },
    onSuccess: () => {
      setName("");
      setEmail("");
      setMessage("");
      toast({ title: "Message received", description: "Thank you for contacting The Portal." });
    },
    onError: (error) => {
      const messageText = error instanceof Error ? error.message : "";
      const rateLimited = messageText.includes("429");
      toast({
        title: "Message not sent",
        description: rateLimited
          ? "Please wait before sending another message."
          : "Please check your details and try again.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    sendMessage.mutate();
  };

  return (
    <InfoPageLayout
      title="Contact"
      description="Send a question about The Portal prototype. Messages are stored so the owner can review them."
    >
      <div className="grid gap-8 md:grid-cols-[0.8fr_1.2fr]">
        <section className="glassmorphism rounded-xl border border-slate-700 p-6 space-y-4">
          <h2 className="font-orbitron text-xl text-cyan-300">Email</h2>
          <p>For direct contact, email:</p>
          <a
            className="break-all text-cyan-300 underline underline-offset-4"
            href={`mailto:${publicContactEmail}`}
          >
            {publicContactEmail}
          </a>
          <p className="text-sm text-gray-400">
            Please do not send passwords, wallet recovery phrases, or private keys.
          </p>
        </section>

        <form onSubmit={handleSubmit} className="glassmorphism rounded-xl border border-slate-700 p-6 space-y-5">
          <div className="space-y-2">
            <Label htmlFor="contact-name">Name</Label>
            <Input id="contact-name" autoComplete="name" maxLength={100} required value={name} onChange={(event) => setName(event.target.value)} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="contact-email">Email</Label>
            <Input id="contact-email" type="email" autoComplete="email" maxLength={254} required value={email} onChange={(event) => setEmail(event.target.value)} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="contact-message">Message</Label>
            <Textarea id="contact-message" minLength={10} maxLength={5000} rows={6} required value={message} onChange={(event) => setMessage(event.target.value)} />
          </div>
          <Button type="submit" disabled={sendMessage.isPending} className="bg-gradient-to-r from-cyan-500 to-purple-500">
            {sendMessage.isPending ? "Sending…" : "Send message"}
          </Button>
          <p className="text-xs text-gray-400">Messages are limited to five submissions per 15 minutes per IP address.</p>
        </form>
      </div>
    </InfoPageLayout>
  );
}
