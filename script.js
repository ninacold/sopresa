const intro = document.getElementById("intro");

const PASSWORD_CORRECTA = "Princesa";

const PISTA_TEXTO = "Me encanta cuando me llamas de esta manera";

const inputPassword = document.getElementById("password");
const btnEntrar = document.getElementById("btnEntrar");
const btnPista = document.getElementById("btnPista");

const zonaPassword = document.getElementById("zonaPassword");
const zonaSecreta = document.getElementById("zonaSecreta");

const mensajeError = document.getElementById("mensajeError");
const pista = document.getElementById("pista");

const btnCarta = document.getElementById("btnCarta");
const btnReiniciar = document.getElementById("btnReiniciar");
const carta = document.getElementById("carta");

let intentos = 0;
const MAX_INTENTOS = 5;

// Enter para enviar
inputPassword.addEventListener("keydown", (e) => {
  if (e.key === "Enter") validarPassword();
});

btnEntrar.addEventListener("click", validarPassword);

btnPista.addEventListener("click", () => {
  pista.hidden = false;
  pista.textContent = "Pista: " + PISTA_TEXTO;
});

btnCarta.addEventListener("click", () => {
  const estaOculta = carta.hidden;
  carta.hidden = !estaOculta;
  btnCarta.textContent = estaOculta ? "Cerrar carta" : "Abrir carta";
});

btnReiniciar.addEventListener("click", () => {
  location.reload();
});

function normalizar(texto) {
  return texto
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, ""); // quita tildes
}

function validarPassword() {
  const escrita = normalizar(inputPassword.value);
  const correcta = normalizar(PASSWORD_CORRECTA);

  if (!escrita) {
    mensajeError.hidden = false;
    mensajeError.textContent = "Escribe algo primero 😄";
    return;
  }

  if (escrita === correcta) {
    intro.hidden = true; 
    zonaPassword.hidden = true;
    zonaSecreta.hidden = false;
    return;
  }

  // ❌ Incorrecta
  intentos++;
  inputPassword.value = "";
  mensajeError.hidden = false;

  const restantes = MAX_INTENTOS - intentos;

  if (restantes > 0) {
    mensajeError.textContent = `Mmm… esa no es 😌 Te quedan ${restantes} intento(s).`;
  } else {
    mensajeError.textContent = "Uy… se acabaron los intentos. Recarga la página para volver a intentarlo ❤️";
    btnEntrar.disabled = true;
    inputPassword.disabled = true;
    btnPista.disabled = true;
  }
}
