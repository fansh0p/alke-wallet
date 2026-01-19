$(function () {
  requireAuth();
  $("#btnLogout").on("click", logout);

  function showMsg($el, type, text) {
    $el.removeClass("d-none alert-success alert-danger alert-warning alert-info")
       .addClass(`alert-${type}`).text(text);
  }

  function formatInputThousands($input){
    const digits = $input.val().replace(/[^\d]/g, "");
    if (!digits) return $input.val("");
    $input.val(Number(digits).toLocaleString("es-CL"));
  }

  function render() {
    const state = getState();
    $("#balance").text(formatCLP(state.balance));

    const tx = state.transactions.slice().reverse().slice(0, 5);
    const $list = $("#lastTx").empty();

    if (tx.length === 0) {
      $list.append(`<li class="list-group-item small-muted">Sin movimientos aún.</li>`);
      return;
    }

    tx.forEach(t => {
      const date = new Date(t.date).toLocaleString("es-CL");
      const sign = (t.type === "withdraw" || t.type === "send") ? "-" : "+";
      $list.append(`
        <li class="list-group-item d-flex justify-content-between align-items-start">
          <div>
            <div class="fw-semibold">${sign} ${formatCLP(t.amount)}</div>
            <div class="small-muted">${t.detail}</div>
          </div>
          <span class="small-muted">${date}</span>
        </li>
      `);
    });
  }

  // Formato CLP en inputs
  $("#depositAmount").on("input", function(){ formatInputThousands($(this)); });
  $("#withdrawAmount").on("input", function(){ formatInputThousands($(this)); });

  // Depositar
  $("#depositForm").on("submit", function (e) {
    e.preventDefault();

    const amount = toNumberCLP($("#depositAmount").val());
    const state = getState();

    if (!amount || amount <= 0) return showMsg($("#depositMsg"), "danger", "Monto inválido.");
    if (amount < 1000) return showMsg($("#depositMsg"), "warning", "Depósito mínimo: $1.000 CLP.");

    state.balance += amount;
    pushTx(state, "deposit", amount, "Depósito realizado");
    saveState(state);

    $("#depositAmount").val("");
    showMsg($("#depositMsg"), "success", `Depósito OK: ${formatCLP(amount)}.`);
    render();
  });

  // Retirar
  $("#withdrawForm").on("submit", function (e) {
    e.preventDefault();

    const amount = toNumberCLP($("#withdrawAmount").val());
    const state = getState();

    if (!amount || amount <= 0) return showMsg($("#withdrawMsg"), "danger", "Monto inválido.");
    if (amount > state.balance) return showMsg($("#withdrawMsg"), "warning", "Saldo insuficiente.");

    state.balance -= amount;
    pushTx(state, "withdraw", amount, "Retiro realizado");
    saveState(state);

    $("#withdrawAmount").val("");
    showMsg($("#withdrawMsg"), "success", `Retiro OK: ${formatCLP(amount)}.`);
    render();
  });

  render();
});
// ===== Importar funciones =====
import { getState, saveState, requireAuth, formatCLP, toNumberCLP, pushTx, logout } from "common.js";