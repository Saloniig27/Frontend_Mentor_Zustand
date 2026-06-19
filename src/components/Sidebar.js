import { useFormStore } from "../store/useFormStore.js";

export default function Sidebar() {
  const { step } = useFormStore.getState();

  const steps = [
    { number: 1, title: "YOUR INFO" },
    { number: 2, title: "SELECT PLAN" },
    { number: 3, title: "ADD-ONS" },
    { number: 4, title: "SUMMARY" },
  ];

  return `
    <aside
      class="w-full shrink-0 md:w-[274px] lg:w-[300px]
      h-[172px] md:h-auto md:min-h-0 md:self-stretch
      bg-[url('./assets/images/bg-sidebar-mobile.svg')]
      md:bg-[url('./assets/images/bg-sidebar-desktop.svg')]
      bg-no-repeat bg-cover bg-center text-white
      px-6 md:px-8 md:py-10 lg:px-10 lg:py-12"
    >
      <div
        class="flex flex-row md:flex-col items-center md:items-start
        justify-center md:justify-start
        gap-6 md:gap-8 md:h-full w-full pt-8 md:pt-0"
      >
        ${steps
          .map(
            (item) => `
              <div class="flex items-center gap-3 md:gap-4">
                <div
                  class="w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-white
                  flex items-center justify-center text-sm font-bold
                  ${
                    step === item.number
                      ? "bg-blue-200 text-blue-950 border-blue-200"
                      : "text-white"
                  }"
                >
                  ${item.number}
                </div>

                <div class="hidden md:block">
                  <p class="text-xs text-blue-300 uppercase tracking-wide">
                    Step ${item.number}
                  </p>

                  <p class="text-sm font-bold tracking-wider uppercase">
                    ${item.title}
                  </p>
                </div>
              </div>
            `
          )
          .join("")}
      </div>
    </aside>
  `;
}