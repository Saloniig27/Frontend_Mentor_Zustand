import { useFormStore } from "../store/useFormStore.js";
import { validatePersonalInfo } from "../utils/validation.js";
import { StepNav, setupStepNav } from "./StepNav.js";

const inputBorder = (error) =>
  error
    ? "border-red-500 focus:border-red-500"
    : "border-purple-200 focus:border-purple-600";

export default function Step1() {
  const { personalInfo, personalInfoErrors } = useFormStore.getState();

  return `
    <div class="flex flex-col flex-1 min-h-0 md:min-h-full">
      <div class="flex-1 bg-white rounded-[10px] shadow-[0_5px_10px_rgba(37,99,235,0.15)] -mt-[4.5rem] relative z-10 px-6 pt-8 pb-6 md:bg-transparent md:rounded-none md:shadow-none md:-mt-0 md:px-0 md:pt-0 md:pb-0">
        <h1 class="text-2xl sm:text-3xl font-bold text-blue-950 mb-2">
          Personal info
        </h1>

        <p class="text-grey-500 mb-6 sm:mb-8">
          Please provide your name, email address, and phone number.
        </p>

        <form id="step1-form" class="flex flex-col gap-4 sm:gap-5" novalidate>
          <div>
            <label
              for="name"
              class="block text-sm font-medium text-blue-950 mb-2"
            >
              Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              placeholder="Enter your name"
              value="${personalInfo.name}"
              class="w-full px-4 py-3 rounded-lg border bg-white text-blue-950 placeholder:text-grey-500 outline-none transition-colors ${inputBorder(personalInfoErrors.name)}"
            />
            ${
              personalInfoErrors.name
                ? `<p class="text-red-500 text-sm mt-1">${personalInfoErrors.name}</p>`
                : ""
            }
          </div>

          <div>
            <label
              for="email"
              class="block text-sm font-medium text-blue-950 mb-2"
            >
              Email Address
            </label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter your email address"
              value="${personalInfo.email}"
              class="w-full px-4 py-3 rounded-lg border bg-white text-blue-950 placeholder:text-grey-500 outline-none transition-colors ${inputBorder(personalInfoErrors.email)}"
            />
            ${
              personalInfoErrors.email
                ? `<p class="text-red-500 text-sm mt-1">${personalInfoErrors.email}</p>`
                : ""
            }
          </div>

          <div>
            <label
              for="phone"
              class="block text-sm font-medium text-blue-950 mb-2"
            >
              Phone Number
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              placeholder="Enter your phone number"
              value="${personalInfo.phone}"
              class="w-full px-4 py-3 rounded-lg border bg-white text-blue-950 placeholder:text-grey-500 outline-none transition-colors ${inputBorder(personalInfoErrors.phone)}"
            />
            ${
              personalInfoErrors.phone
                ? `<p class="text-red-500 text-sm mt-1">${personalInfoErrors.phone}</p>`
                : ""
            }
          </div>
        </form>
      </div>

      ${StepNav({ showBack: false, nextId: "step1-next" })}
    </div>
  `;
}

export function setupStep1(root) {
  root.querySelector("#step1-form")?.addEventListener("input", (event) => {
    const { name, value } = event.target;

    if (name) {
      useFormStore.getState().updatePersonalInfo({ [name]: value });
    }
  });

  setupStepNav(root, {
    nextId: "step1-next",
    onNext: () => {
      const store = useFormStore.getState();
      const errors = validatePersonalInfo(store.personalInfo);

      if (Object.keys(errors).length > 0) {
        store.setPersonalInfoErrors(errors);
        return;
      }

      store.setPersonalInfoErrors({ name: "", email: "", phone: "" });
      store.nextStep();
    },
  });
}
