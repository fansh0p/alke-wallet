$(function () {
  requireAuth();

  const state = getState();
  $("#balance").text(formatCLP(state.balance));

  // Efecto jQuery (pedido en la pauta)
  $("#cards").fadeIn(250);

  $("#btnLogout").on("click", logout);
});
// ===== Importar funciones =====
import { getState, requireAuth, formatCLP, logout } from "common.js";