import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

interface CurrentUserResponse {
  user: {
    id: number;
    onboardingCompleted: boolean;
  } | null;
}

interface OnboardingProgress {
  currentStep: number;
}

export default function OnboardingWizard() {
  const [selectedRole, setSelectedRole] = useState<string | null>(null);
  const { data: authData } = useQuery<CurrentUserResponse>({
    queryKey: ["/api/auth/me"],
  });
  const currentUser = authData?.user;
  const { data: onboardingProgress, isLoading: isProgressLoading, isError: hasProgressError } =
    useQuery<OnboardingProgress>({
      queryKey: ["/api/users", currentUser?.id, "onboarding"],
      enabled: Boolean(currentUser && !currentUser.onboardingCompleted),
      queryFn: async ({ signal }) => {
        const response = await fetch(`/api/users/${currentUser!.id}/onboarding`, {
          credentials: "include",
          signal,
        });
        if (!response.ok) {
          throw new Error("Unable to load onboarding progress.");
        }
        return response.json();
      },
    });

  const roles = [
    {
      id: "creator",
      title: "Creator",
      icon: "fas fa-palette",
      description: "Mint, showcase, and sell your digital creations with affordable gas fees and smart royalty distribution.",
      color: "from-blue-500 to-blue-700",
      borderColor: "border-blue-500",
      textColor: "text-blue-500",
      hoverColor: "hover:from-blue-500/10 hover:to-blue-700/10",
      features: [
        "Drag & drop minting",
        "Smart contract templates", 
        "Personal storefront"
      ]
    },
    {
      id: "developer", 
      title: "Developer",
      icon: "fas fa-code",
      description: "Explore planned API and integration tools for application development.",
      color: "from-purple-500 to-indigo-600",
      borderColor: "border-purple-500",
      textColor: "text-purple-500",
      hoverColor: "hover:from-purple-500/10 hover:to-indigo-600/10",
      features: [
        "REST API access (planned)",
        "SDK and documentation (planned)",
        "Webhook integrations (planned)"
      ]
    },
    {
      id: "investor",
      title: "Investor", 
      icon: "fas fa-gem",
      description: "Discover and track digital assets with portfolio insights and fractional ownership tools.",
      color: "from-cyan-400 to-teal-600",
      borderColor: "border-cyan-400",
      textColor: "text-cyan-400",
      hoverColor: "hover:from-cyan-400/10 hover:to-teal-600/10",
      features: [
        "Fractional ownership",
        "Portfolio organization (planned)",
        "Portfolio insights"
      ]
    }
  ];

  return (
    <section className="py-20 px-6 bg-gradient-to-b from-slate-900 to-slate-800">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="font-orbitron font-black text-4xl md:text-5xl mb-6 bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
            Choose Your Path
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Select your role to unlock personalized features and experiences
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {roles.map((role) => (
            <Card 
              key={role.id}
              className={`group glassmorphism p-8 rounded-2xl ${role.hoverColor} transition-all duration-300 cursor-pointer border-2 border-transparent hover:${role.borderColor} ${
                selectedRole === role.id ? role.borderColor : ''
              }`}
              onClick={() => setSelectedRole(role.id)}
            >
              <CardContent className="p-0">
                <div className="text-center">
                  <div className={`w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br ${role.color} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                    <i className={`${role.icon} text-3xl text-white`}></i>
                  </div>
                  <h3 className={`font-orbitron font-bold text-2xl mb-4 ${role.textColor} group-hover:text-cyan-400 transition-colors`}>
                    {role.title}
                  </h3>
                  <p className="text-gray-300 mb-6 leading-relaxed">
                    {role.description}
                  </p>
                  <ul className="text-sm text-left space-y-2 text-gray-400">
                    {role.features.map((feature, index) => (
                      <li key={index} className="flex items-center">
                        <i className={`fas fa-check ${role.textColor} mr-2`}></i>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  {role.id === "investor" && (
                    <p className="mt-3 text-left text-xs text-gray-500">
                      Availability subject to applicable regulations
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        {currentUser && !currentUser.onboardingCompleted && !isProgressLoading && !hasProgressError && onboardingProgress && (
          <div className="mt-16 max-w-2xl mx-auto">
            <Card className="glassmorphism p-6 rounded-xl">
              <CardContent className="p-0">
                <div className="flex items-center justify-between mb-4">
                  <span className="font-orbitron font-bold text-lg">Setup Progress</span>
                  <span className="text-sm text-gray-400">
                    Step {onboardingProgress.currentStep} of 4
                  </span>
                </div>
                <Progress
                  value={Math.min(100, Math.max(0, (onboardingProgress.currentStep / 4) * 100))}
                  className="w-full h-2 mb-4"
                />
                <div className="text-sm text-gray-400">
                  Next: Account verification and privacy preferences
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </section>
  );
}
