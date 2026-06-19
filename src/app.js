import { useFormStore } from "./store/useFormStore.js";

import Sidebar from "./components/Sidebar.js";
import Step1, { setupStep1 } from "./components/Step1.js";
import Step2, { setupStep2 } from "./components/Step2.js";
import Step3, { setupStep3 } from "./components/Step3.js";
import Step4, { setupStep4 } from "./components/Step4.js";
import Step5 from "./components/Step5.js";


function shouldRerender(state) {
  return JSON.stringify({
    step: state.step,
    personalInfoErrors: state.personalInfoErrors,
    billing: state.billing,
    selectedPlanId: state.selectedPlanId,
    addons: state.addons,
    planError: state.planError,
  });
}

function renderStep(step) {
  switch (step) {
    case 1:
      return Step1();
    case 2:
      return Step2();
    case 3:
      return Step3();
    case 4:
      return Step4();
    case 5:
      return Step5();
    default:
      return Step1();
  }
}

function setupStepListeners(step, root) {
  switch (step) {
    case 1:
      setupStep1(root);
      break;
    case 2:
      setupStep2(root);
      break;
    case 3:
      setupStep3(root);
      break;
    case 4:
      setupStep4(root);
      break;
  }
}

export default function App() {
  const { step } = useFormStore.getState();

  if (step === 5) {
    return `
      <div class="w-full flex-1 flex flex-col bg-blue-100 md:bg-white min-h-0 justify-center px-4 py-8 sm:px-6 sm:py-10 md:px-10 md:py-12 lg:px-16 lg:py-16">
        <div class="w-full max-w-lg mx-auto flex-1 flex flex-col justify-center">
          ${renderStep(step)}
        </div>
      </div>
    `;
  }

  return `
    <div class="w-full flex-1 flex flex-col md:flex-row bg-blue-100 md:bg-white min-h-0">
      ${Sidebar()}

      <div class="flex-1 flex flex-col min-h-0 md:overflow-y-auto md:px-10 md:py-12 lg:px-16 lg:py-16">
        <div class="w-full max-w-2xl mx-auto md:mx-0 md:max-w-none flex-1 flex flex-col px-4 md:px-0 pb-24 md:pb-0">
          ${renderStep(step)}
        </div>
      </div>
    </div>
  `;
}

export function mountApp(root) {
  function render() {
    const { step } = useFormStore.getState();

    root.innerHTML = App();
    setupStepListeners(step, root);
  }

  let prevSnapshot = shouldRerender(useFormStore.getState());

  render();

  useFormStore.subscribe(() => {
    const snapshot = shouldRerender(useFormStore.getState());

    if (snapshot !== prevSnapshot) {
      prevSnapshot = snapshot;
      render();
    }
  });
}
