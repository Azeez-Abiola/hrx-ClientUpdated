import { create } from "zustand";
import { persist } from "zustand/middleware";

interface OnboardingState {
    currentStep: number;
    onboardingData: Record<string, any>;
    setStep: (step: number) => void;
    nextStep: () => void;
    prevStep: () => void;
    updateData: (data: Record<string, any>) => void;
    resetOnboarding: () => void;
}

const useOnboardingStore = create<OnboardingState>()(
    persist(
        (set) => ({
            currentStep: 0,
            onboardingData: {},

            setStep: (step) => set({ currentStep: step }),

            nextStep: () => set((state) => ({ currentStep: state.currentStep + 1 })),

            prevStep: () => set((state) => ({ currentStep: Math.max(0, state.currentStep - 1) })),

            updateData: (data) =>
                set((state) => ({
                    onboardingData: { ...state.onboardingData, ...data },
                })),

            resetOnboarding: () => set({ currentStep: 0, onboardingData: {} }),
        }),
        {
            name: "hrx-onboarding-storage",
        }
    )
);

export default useOnboardingStore;
