import { useFormStore } from "../store/useFormStore.js";
import { plans } from "../data/plans.js";
import { addons as addonsData } from "../data/addons.js";
import { calculateTotal } from "../utils/calculateTotal.js";
import { formatPrice } from "../utils/formatPrice.js";
import { StepNav, setupStepNav } from "./StepNav.js";

export default function Step4() {
  const { billing, selectedPlanId, addons: selectedAddons } =
    useFormStore.getState();

  const plan = selectedPlanId ? plans[selectedPlanId] : null;
  const planPrice = plan
    ? billing === "monthly"
      ? plan.monthly
      : plan.yearly
    : 0;

  const addonRows = selectedAddons
    .map((addonId) => {
      const addon = addonsData[addonId];

      if (!addon) return "";

      const price = billing === "monthly" ? addon.monthly : addon.yearly;

      return `
        <div class="flex justify-between text-grey-500 text-sm">
          <span>${addon.title}</span>
          <span>+${formatPrice(price, billing)}</span>
        </div>
      `;
    })
    .join("");

  const total = calculateTotal(selectedPlanId, selectedAddons, billing);
  const totalLabel =
    billing === "monthly"
      ? `$${total}/mo`
      : `$${total}/yr`;

  return `
    <div class="flex flex-col flex-1 min-h-0 md:min-h-full">
      <div class="flex-1 bg-white rounded-[10px] shadow-[0_5px_10px_rgba(37,99,235,0.15)] -mt-[4.5rem] relative z-10 px-6 pt-8 pb-6 md:bg-transparent md:rounded-none md:shadow-none md:-mt-0 md:px-0 md:pt-0 md:pb-0">
        <h1 class="text-2xl sm:text-3xl font-bold text-blue-950 mb-2">
          Finishing up
        </h1>

        <p class="text-grey-500 mb-6 sm:mb-8">
          Double-check everything looks OK before confirming.
        </p>

        <div class="bg-blue-50 rounded-lg p-4 sm:p-6">
          <div class="flex justify-between items-start pb-4 border-b border-purple-200">
            <div>
              <p class="font-bold text-blue-950">
                ${plan?.label ?? ""} (${billing.charAt(0).toUpperCase() + billing.slice(1)})
              </p>
              <button
                type="button"
                id="change-plan"
                class="text-sm text-purple-600 underline hover:text-purple-600/80 transition-colors mt-1"
              >
                Change
              </button>
            </div>
            <p class="font-bold text-blue-950 text-sm sm:text-base">
              ${formatPrice(planPrice, billing)}
            </p>
          </div>

          <div class="flex flex-col gap-3 pt-4">
            ${addonRows || `<p class="text-grey-500 text-sm">No add-ons selected</p>`}
          </div>
        </div>

        <div class="flex justify-between items-center mt-4 sm:mt-6 px-0 sm:px-6 md:px-6">
          <p class="text-grey-500 text-sm">
            Total (per ${billing === "monthly" ? "month" : "year"})
          </p>
          <p class="text-purple-600 font-bold text-lg">${totalLabel}</p>
        </div>
      </div>

      ${StepNav({
        showBack: true,
        nextLabel: "Confirm",
        nextId: "step4-confirm",
      })}
    </div>
  `;
}

export function setupStep4(root) {
  root.querySelector("#change-plan")?.addEventListener("click", () => {
    useFormStore.getState().setStep(2);
  });

  setupStepNav(root, {
    nextId: "step4-confirm",
    onBack: () => useFormStore.getState().prevStep(),
    onNext: () => useFormStore.getState().nextStep(),
  });
}
