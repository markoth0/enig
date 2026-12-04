async function ir() {
  const r = document.getElementById("resposta").value
    .trim().toLowerCase()
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]/g, "");

  if (!r) return;

  try {
    const resp = await fetch("/" + r, { method: "HEAD" });
    if (resp.ok) {
      location.href = "/" + r;
    } else {
      alert("resposta errada.");
    }
  } catch (e) {
    alert("Erro ao verificar a resposta.");
  }
}

// Enter também envia
document.addEventListener("DOMContentLoaded", () => {
  const campo = document.getElementById("resposta");
  if (campo) campo.addEventListener("keydown", e => {
    if (e.key === "Enter") ir();
  });
});
