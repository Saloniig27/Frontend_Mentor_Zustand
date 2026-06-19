export default function Step5() {
  return `
    <div class="flex flex-col items-center justify-center text-center flex-1 py-8 sm:py-12 bg-white rounded-[10px] shadow-[0_5px_10px_rgba(37,99,235,0.15)] px-6 md:bg-transparent md:rounded-none md:shadow-none md:px-0">
      <img
        src="./assets/images/icon-thank-you.svg"
        alt=""
        class="w-20 h-20 mb-6"
      />

      <h1 class="text-2xl sm:text-3xl font-bold text-blue-950 mb-2">
        Thank you!
      </h1>

      <p class="text-grey-500 max-w-md leading-relaxed">
        Thanks for confirming your subscription! We hope you have fun
        using our platform. If you ever need support, please feel free to
        email us at support@frontendmentor.com.
      </p>
    </div>
  `;
}
