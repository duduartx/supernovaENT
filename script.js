document.addEventListener("DOMContentLoaded", () => {

  // Stagger animation for fade-up elements
  document.querySelectorAll(".fade-up").forEach((el, i) => {
    el.style.animationDelay = (i * 80) + "ms";
  });

  // Botões de ingressos → substitua pelos links oficiais depois
  document.querySelectorAll("[data-ticket]").forEach(btn => {
    btn.addEventListener("click", e => {
      e.preventDefault();

      const local = btn.dataset.ticket;

      const links = {
        "espaco-unimed": "https://www.sympla.com.br",
        "aue-clube": "https://www.sympla.com.br",
        "etg-areninhall": "https://www.sympla.com.br"
      };

      window.open(links[local], "_blank");
    });
  });

});
