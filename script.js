// Ano no rodapé
document.addEventListener("DOMContentLoaded", () => {
  const el = document.getElementById("ano")
  if (el) el.textContent = new Date().getFullYear()
})
