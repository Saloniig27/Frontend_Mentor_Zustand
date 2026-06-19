export function StepNav({
  showBack = true,
  nextLabel = "Next Step",
  nextId = "step-next",
} = {}) {
  return `
    <div class="fixed bottom-0 left-0 right-0 z-20 bg-white px-4 py-4 flex ${showBack ? "justify-between" : "justify-end"} md:static md:z-auto md:bg-transparent md:px-0 md:py-0 md:mt-8 lg:mt-10">
      ${
        showBack
          ? `
            <button
              type="button"
              id="step-back"
              class="text-grey-500 font-medium px-2 py-3 hover:text-blue-950 transition-colors"
            >
              Go Back
            </button>
          `
          : ""
      }
      <button
        type="button"
        id="${nextId}"
        class="bg-blue-950 text-white font-medium px-6 py-3 sm:px-8 rounded-lg hover:opacity-90 transition-opacity"
      >
        ${nextLabel}
      </button>
    </div>
  `;
}

export function setupStepNav(root, { onBack, onNext, nextId = "step-next" }) {
  root.querySelector("#step-back")?.addEventListener("click", onBack);
  root.querySelector(`#${nextId}`)?.addEventListener("click", onNext);
}
