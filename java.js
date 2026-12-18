document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contact-form");
  const statusEl = document.getElementById("form-status");

  if (!form || !statusEl) {
    return;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const subject = form.subject.value.trim();
    const message = form.message.value.trim();

    statusEl.className = "form-status";

    if (!name || !email || !subject || !message) {
      statusEl.textContent = "يرجى تعبئة جميع الحقول المطلوبة قبل الإرسال.";
      statusEl.classList.add("error");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      statusEl.textContent = "يرجى إدخال بريد إلكتروني صحيح.";
      statusEl.classList.add("error");
      return;
    }

    statusEl.textContent = "تم استلام رسالتك بنجاح. سنتواصل معك عبر هاتف القسم 07883337000 عند الحاجة.";
    statusEl.classList.add("success");
    form.reset();
  });
});
