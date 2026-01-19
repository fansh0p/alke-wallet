$(function () {
  requireAuth();

  let state = getState();
  $("#balance").text(formatCLP(state.balance));
  $("#btnLogout").on("click", logout);

  function showMsg(type, text) {
    $("#msg")
      .removeClass("d-none alert-success alert-danger alert-warning")
      .addClass(`alert-${type}`)
      .text(text);
  }

  function renderContacts() {
    state = getState();
    const $ul = $("#contactsUl").empty();
    if (!state.contacts.length) {
      $ul.append(`<li class="list-group-item small-muted">Sin contactos aún.</li>`);
      return;
    }
    state.contacts.forEach(c => {
      $ul.append(`<li class="list-group-item d-flex justify-content-between">
        <span>${c.name} <span class="small-muted">(${c.alias})</span></span>
        <span class="small-muted">${c.account || ""}</span>
      </li>`);
    });
  }

  // Autocomplete
  $("#contact").on("input", function () {
    const q = $(this).val().toLowerCase();
    const $list = $("#contactList").empty();
    if (!q) return;

    const matches = state.contacts.filter(c =>
      c.name.toLowerCase().includes(q) || c.alias.toLowerCase().includes(q)
    );

    matches.slice(0, 6).forEach(c => {
      $list.append(`
        <button type="button" class="list-group-item list-group-item-action">
          ${c.name} (${c.alias})
        </button>
      `);
    });
  });

  $("#contactList").on("click", "button", function () {
    $("#contact").val($(this).text());
    $("#contactList").empty();
  });

  // Formato CLP
  $("#amount").on("input", function () {
    const digits = $(this).val().replace(/[^\d]/g, "");
    if (!digits) return $(this).val("");
    $(this).val(Number(digits).toLocaleString("es-CL"));
  });

  // Enviar
  $("#sendForm").on("submit", function (e) {
    e.preventDefault();

    state = getState();

    const contact = $("#contact").val().trim();
    const amount = toNumberCLP($("#amount").val());

    if (!contact) return showMsg("danger", "Debes seleccionar un contacto.");
    if (!amount || amount <= 0) return showMsg("danger", "Monto inválido.");
    if (amount > state.balance) return showMsg("warning", "Saldo insuficiente.");

    state.balance -= amount;
    pushTx(state, "send", amount, `Envío a ${contact}`);
    saveState(state);

    $("#balance").text(formatCLP(state.balance));
    $("#sendForm")[0].reset();
    showMsg("success", `Envío realizado: ${formatCLP(amount)}.`);
  });

  // Agregar contacto
  $("#addContactForm").on("submit", function (e) {
    e.preventDefault();

    state = getState();
    const name = $("#newName").val().trim();
    const alias = $("#newAlias").val().trim();
    if (!name || !alias) return;

    state.contacts.push({ name, alias, account: "Cuenta interna" });
    saveState(state);

    $("#newName").val("");
    $("#newAlias").val("");
    renderContacts();
    alert("Contacto agregado");
  });

  renderContacts();
});
// ===== Importar funciones =====
import { getState, saveState, requireAuth, formatCLP, toNumberCLP, pushTx, logout } from "common.js";