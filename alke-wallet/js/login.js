$(function () {
  const state = getState();
  if (state.loggedIn) window.location.href = "menu.html";

  $("#loginForm").on("submit", function (e) {
    e.preventDefault();

    const email = $("#email").val().trim();
    const password = $("#password").val().trim();

    const st = getState();
    const ok = (email === st.user.email && password === st.user.password);

    if (!ok) {
      $("#msg").removeClass("d-none").text("Credenciales incorrectas.");
      return;
    }

    st.loggedIn = true;
    saveState(st);
    window.location.href = "menu.html";
  });
});
// ===== Importar funciones =====
import { getState, saveState } from "./common.js";  