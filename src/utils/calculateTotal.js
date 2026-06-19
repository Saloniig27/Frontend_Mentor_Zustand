import { plans } from "../data/plans.js";
import { addons as addonsData } from "../data/addons.js";

export function calculateTotal(selectedPlanId, selectedAddonIds, billing) {
  if (!selectedPlanId || !plans[selectedPlanId]) return 0;

  const plan = plans[selectedPlanId];
  let total = billing === "monthly" ? plan.monthly : plan.yearly;

  selectedAddonIds.forEach((addonId) => {
    const addon = addonsData[addonId];

    if (addon) {
      total += billing === "monthly" ? addon.monthly : addon.yearly;
    }
  });

  return total;
}
