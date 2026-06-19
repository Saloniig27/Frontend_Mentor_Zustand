import { createStore } from "https://esm.sh/zustand/vanilla";

export const useFormStore = createStore((set) => ({
  step: 1,

  personalInfo: {
    name: "",
    email: "",
    phone: "",
  },

  personalInfoErrors: {
    name: "",
    email: "",
    phone: "",
  },

  billing: "monthly",
  selectedPlanId: null,
  addons: [],
  planError: "",

  nextStep: () =>
    set((state) => ({
      step: state.step + 1,
    })),

  prevStep: () =>
    set((state) => ({
      step: Math.max(1, state.step - 1),
    })),

  setStep: (step) =>
    set(() => ({
      step,
    })),

  updatePersonalInfo: (data) =>
    set((state) => ({
      personalInfo: {
        ...state.personalInfo,
        ...data,
      },
    })),

  setPersonalInfoErrors: (errors) =>
    set((state) => ({
      personalInfoErrors: {
        ...state.personalInfoErrors,
        ...errors,
      },
    })),

  setBilling: (billing) =>
    set(() => ({
      billing,
    })),

  setSelectedPlanId: (selectedPlanId) =>
    set(() => ({
      selectedPlanId,
      planError: "",
    })),

  setPlanError: (planError) =>
    set(() => ({
      planError,
    })),

  toggleAddon: (addonId) =>
    set((state) => ({
      addons: state.addons.includes(addonId)
        ? state.addons.filter((id) => id !== addonId)
        : [...state.addons, addonId],
    })),
}));
