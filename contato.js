// Abre e fecha FAQ
document.querySelectorAll(".faq-question").forEach(button => {
  button.addEventListener("click", () => {
    const answer = button.nextElementSibling;
    answer.style.display = answer.style.display === "block" ? "none" : "block";
  });
});

// Alerta ao enviar formulário
document.querySelector(".form").addEventListener("submit", (e) => {
  e.preventDefault(); // impede recarregar a página

  alert("Sua mensagem foi enviada para a equipe da Supernova!");

  e.target.reset(); // limpa o formulário
});
