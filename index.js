function ir() {
  const r = document.getElementById("resposta").value
    .trim().toLowerCase()
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]/g, "");
  if (r) location.href = "/" + r;
}

// Enter também envia
document.addEventListener("DOMContentLoaded", () => {
  const campo = document.getElementById("resposta");
  if (campo) campo.addEventListener("keydown", e => {
    if (e.key === "Enter") ir();
  });
});
