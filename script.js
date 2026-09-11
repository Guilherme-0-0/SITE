const form = document.getElementById("trainingForm");
const message = document.getElementById("message");

const FORM_URL = "https://forms.gle/oSkN1iXJ4m3hjFQJ9";

if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const emailInput = document.getElementById("email");
    const passwordInput = document.getElementById("password");

    const email = emailInput.value.trim();

    // Segurança: a senha é descartada imediatamente.
    // Ela não é armazenada, enviada, colocada na URL ou registrada no console.
    passwordInput.value = "";

    const allowedDomains = ["@exemplo.local", "@treinamento.local"];

    if (!allowedDomains.some(domain => email.toLowerCase().endsWith(domain))) {
      message.hidden = false;
      message.textContent =
        "Use um endereço fictício terminado em @exemplo.local ou @treinamento.local.";
      return;
    }

    message.hidden = false;
    message.textContent =
      "Simulação concluída. Redirecionando para o formulário verdadeiro...";

    // Redireciona apenas para o Google Forms real.
    setTimeout(() => {
      window.location.href = FORM_URL;
    }, 900);
  });
}
