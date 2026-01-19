$(function () {
  requireAuth();
  $("#btnLogout").on("click", logout);

  const state = getState();
  $("#balance").text(formatCLP(state.balance));

  const tx = state.transactions.slice().reverse(); // más recientes arriba
  const $body = $("#txBody").empty();

  if (!tx.length) {
    $("#empty").removeClass("d-none");
    return;
  }

  tx.forEach(t => {
    const date = new Date(t.date).toLocaleString("es-CL");
    const tipo = (t.type === "deposit") ? "Depósito"
              : (t.type === "withdraw") ? "Retiro"
              : (t.type === "send") ? "Envío"
              : "Movimiento";

    const sign = (t.type === "withdraw" || t.type === "send") ? "-" : "+";

    $body.append(`
      <tr>
        <td class="small-muted">${date}</td>
        <td><span class="badge text-bg-light">${tipo}</span></td>
        <td>${t.detail}</td>
        <td class="text-end fw-semibold">${sign} ${formatCLP(t.amount)}</td>
      </tr>
    `);
  });
});
// ===== Importar funciones =====
import { getState, requireAuth, formatCLP, logout } from "common.js";   