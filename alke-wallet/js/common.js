// ===== Helpers CLP =====
function formatCLP(value) {
  const n = Number(value) || 0;
  return n.toLocaleString("es-CL", { style: "currency", currency: "CLP" });
}
function toNumberCLP(inputValue) {
  const clean = String(inputValue).replace(/[^\d]/g, "");
  return clean ? Number(clean) : 0;
}

// ===== Estado App (localStorage) =====
const STORAGE_KEY = "alke_wallet_v1";

function getState() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw) return JSON.parse(raw);

  // Usuario demo "asignado"
  const initial = {
    loggedIn: false,
    user: { email: "francisco@alkewallet.cl", password: "1234", name: "Francisco" },
    balance: 250000,
    contacts: [
      { name: "Juan Pérez", alias: "Juan", account: "Cuenta Demo 1" },
      { name: "María Soto", alias: "Maria", account: "Cuenta Demo 2" }
    ],
    transactions: [
      { type: "deposit", amount: 250000, detail: "Saldo inicial", date: new Date().toISOString() }
    ]
  };

  localStorage.setItem(STORAGE_KEY, JSON.stringify(initial));
  return initial;
}

function saveState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function requireAuth() {
  const state = getState();
  if (!state.loggedIn) window.location.href = "login.html";
}

function logout() {
  const state = getState();
  state.loggedIn = false;
  saveState(state);
  window.location.href = "login.html";
}

// Registrar transacción estandarizada
function pushTx(state, type, amount, detail) {
  state.transactions.push({
    type,
    amount,
    detail,
    date: new Date().toISOString()
  });
}
// ===== Exportar funciones ===== 