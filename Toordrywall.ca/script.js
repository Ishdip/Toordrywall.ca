const form = document.querySelector(".appointment-form");

if (form) {
  form.addEventListener("submit", () => {
    const nextInput = form.querySelector('input[name="_next"]');

    if (nextInput) {
      nextInput.value = `${window.location.origin}${window.location.pathname.replace(/index\.html$/, "")}thank-you.html`;
    }
  });
}
