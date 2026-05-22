"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { StepIndicator } from "@/components/onboarding/step-indicator";
import { StepCompany } from "@/components/onboarding/step-company";
import { StepTeam } from "@/components/onboarding/step-team";
import { StepProject } from "@/components/onboarding/step-project";

const steps = [
  { number: 1, label: "Sua empresa" },
  { number: 2, label: "Seu time" },
  { number: 3, label: "Primeiro projeto" },
];

export default function OnboardingPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const router = useRouter();

  const handleComplete = () => {
    router.push("/dashboard");
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header with Step Indicator */}
      <div className="border-b border-gray-100 py-8">
        <div className="max-w-2xl mx-auto px-4">
          <StepIndicator currentStep={currentStep} steps={steps} />
        </div>
      </div>

      {/* Content */}
      <div className="flex items-center justify-center min-h-[calc(100vh-120px)] p-6">
        {currentStep === 1 && (
          <StepCompany
            onNext={() => setCurrentStep(2)}
            onSkip={() => setCurrentStep(2)}
          />
        )}
        {currentStep === 2 && (
          <StepTeam
            onNext={() => setCurrentStep(3)}
            onSkip={() => setCurrentStep(3)}
          />
        )}
        {currentStep === 3 && (
          <StepProject
            onComplete={handleComplete}
            onSkip={handleComplete}
          />
        )}
      </div>
    </div>
  );
}
