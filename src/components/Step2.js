import { useFormStore } from "../store/useFormStore.js";
import { plans } from "../data/plans.js";
import { formatPrice } from "../utils/formatPrice.js";
import { StepNav, setupStepNav } from "./StepNav.js";

function planCardClass(isSelected) {
  return isSelected
    ? "border-purple-600 bg-blue-50 md:border-purple-600"
    : "border-purple-200 bg-white hover:border-purple-600";
}

function billingLabelClass(isActive) {
  return isActive
    ? "text-sm font-bold text-blue-950"
    : "text-sm font-medium text-grey-500";
}

export default function Step2() {
  const { billing, selectedPlanId, planError } = useFormStore.getState();

  return `
    <div class="flex flex-col flex-1 min-h-0 md:min-h-full">
      <div class="flex-1 bg-white rounded-[10px] shadow-[0_5px_10px_rgba(37,99,235,0.15)] -mt-[4.5rem] relative z-10 px-6 pt-8 pb-6 md:bg-transparent md:rounded-none md:shadow-none md:-mt-0 md:px-0 md:pt-0 md:pb-0">
        <h1 class="text-2xl sm:text-3xl font-bold text-blue-950 mb-2">
          Select your plan
        </h1>

        <p class="text-grey-500 mb-6 sm:mb-8">
          You have the option of monthly or yearly billing.
        </p>

        <div class="flex flex-col gap-3 sm:gap-4 md:flex-row md:gap-4 mb-6 sm:mb-8">
          ${Object.values(plans)
            .map((plan) => {
              const isSelected = selectedPlanId === plan.id;
              const price =
                billing === "monthly" ? plan.monthly : plan.yearly;

              return `
                <button
                  type="button"
                  data-plan-id="${plan.id}"
                  class="plan-card w-full md:flex-1 flex flex-row md:flex-col items-center md:items-start gap-4 md:gap-6 p-4 sm:p-5 rounded-lg border md:border-2 text-left transition-colors cursor-pointer ${planCardClass(isSelected)}"
                >
                  <img
                    src="${plan.icon}"
                    alt=""
                    class="w-10 h-10 shrink-0"
                  />
                  <div>
                    <p class="font-bold text-blue-950">${plan.label}</p>
                    <p class="text-grey-500 text-sm">${formatPrice(price, billing)}</p>
                    ${
                      billing === "yearly"
                        ? `<p class="text-blue-950 text-sm mt-1">2 months free</p>`
                        : ""
                    }
                  </div>
                </button>
              `;
            })
            .join("")}
        </div>

        <div class="flex w-full justify-center items-center gap-3 sm:gap-4 bg-blue-100 rounded-lg px-4 py-3 sm:px-5 mb-6 sm:mb-8">
            <span class="${billingLabelClass(billing === "monthly")}">Monthly</span>

            <button
              type="button"
              id="billing-toggle"
              role="switch"
              aria-checked="${billing === "yearly"}"
              aria-label="Toggle billing period"
              class="relative w-12 h-6 rounded-full bg-blue-950 transition-colors shrink-0"
            >
              <span
                class="absolute top-1 left-1 w-4 h-4 rounded-full bg-white transition-transform ${
                  billing === "yearly" ? "translate-x-6" : ""
                }"
              ></span>
            </button>

            <span class="${billingLabelClass(billing === "yearly")}">Yearly</span>
        </div>

        ${
          planError
            ? `<p class="text-red-500 text-sm -mt-4 mb-4">${planError}</p>`
            : ""
        }
      </div>

      ${StepNav({ showBack: true, nextId: "step2-next" })}
    </div>
  `;
}

export function setupStep2(root) {
  root.querySelector("#billing-toggle")?.addEventListener("click", () => {
    const { billing, setBilling } = useFormStore.getState();
    setBilling(billing === "monthly" ? "yearly" : "monthly");
  });

  root.querySelectorAll(".plan-card").forEach((card) => {
    card.addEventListener("click", () => {
      const planId = card.dataset.planId;
      useFormStore.getState().setSelectedPlanId(planId);
    });
  });

  setupStepNav(root, {
    nextId: "step2-next",
    onBack: () => useFormStore.getState().prevStep(),
    onNext: () => {
      const { selectedPlanId, setPlanError, nextStep } =
        useFormStore.getState();

      if (!selectedPlanId) {
        setPlanError("Please select a plan to continue");
        return;
      }

      nextStep();
    },
  });
}
