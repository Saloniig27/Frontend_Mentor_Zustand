import { useFormStore } from "../store/useFormStore.js";
import { addons } from "../data/addons.js";
import { formatPrice } from "../utils/formatPrice.js";
import { StepNav, setupStepNav } from "./StepNav.js";

function addonCardClass(isSelected) {
  return isSelected
    ? "border-purple-600 bg-blue-50"
    : "border-purple-200 hover:border-purple-600";
}

export default function Step3() {
  const { billing, addons: selectedAddons } = useFormStore.getState();

  return `
    <div class="flex flex-col flex-1 min-h-0 md:min-h-full">
      <div class="flex-1 bg-white rounded-[10px] shadow-[0_5px_10px_rgba(37,99,235,0.15)] -mt-[4.5rem] relative z-10 px-6 pt-8 pb-6 md:bg-transparent md:rounded-none md:shadow-none md:-mt-0 md:px-0 md:pt-0 md:pb-0">
        <h1 class="text-2xl sm:text-3xl font-bold text-blue-950 mb-2">
          Pick add-ons
        </h1>

        <p class="text-grey-500 mb-6 sm:mb-8">
          Add-ons help enhance your gaming experience.
        </p>

        <div class="flex flex-col gap-3 sm:gap-4">
          ${Object.values(addons)
            .map((addon) => {
              const isSelected = selectedAddons.includes(addon.id);
              const price =
                billing === "monthly" ? addon.monthly : addon.yearly;

              return `
                <label
                  class="addon-card flex items-center gap-4 p-4 sm:p-5 rounded-lg border md:border-2 cursor-pointer transition-colors ${addonCardClass(isSelected)}"
                >
                  <input
                    type="checkbox"
                    class="addon-checkbox w-5 h-5 accent-purple-600 shrink-0"
                    data-addon-id="${addon.id}"
                    ${isSelected ? "checked" : ""}
                  />
                  <div class="flex-1 min-w-0">
                    <p class="font-bold text-blue-950">${addon.title}</p>
                    <p class="text-grey-500 text-sm">${addon.desc}</p>
                  </div>
                  <p class="text-sm shrink-0 ${isSelected ? "text-purple-600" : "text-grey-500"}">
                    +${formatPrice(price, billing)}
                  </p>
                </label>
              `;
            })
            .join("")}
        </div>
      </div>

      ${StepNav({ showBack: true, nextId: "step3-next" })}
    </div>
  `;
}

export function setupStep3(root) {
  root.querySelectorAll(".addon-checkbox").forEach((checkbox) => {
    checkbox.addEventListener("change", () => {
      const addonId = checkbox.dataset.addonId;
      useFormStore.getState().toggleAddon(addonId);
    });
  });

  setupStepNav(root, {
    nextId: "step3-next",
    onBack: () => useFormStore.getState().prevStep(),
    onNext: () => useFormStore.getState().nextStep(),
  });
}
