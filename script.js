const nomeCorreto = "Maria Eduarda Rodrigues Constâncio";

const normalizar = (texto) =>
  texto.normalize("NFD").replace(/\p{Diacritic}/gu, "")
    .toLowerCase().trim().replace(/\s+/g, " ");

document.querySelector("#form-entrada").addEventListener("submit", (e) => {
  e.preventDefault();
  const resposta = document.querySelector("#nome").value;

  if (normalizar(resposta) === normalizar(nomeCorreto)) {
    window.location.href = "home.html";
  } else {
    document.querySelector("#erro").textContent = "Hmm, tente de novo 💔";
  }
});

const NOME_CORRETO_LOADING = "Maria Eduarda Rodrigues Constâncio"; // mantenha igual ao do script.js
const DESTINO_LOADING = "home.html";
const TEMPO_LOADING = 3000; // em milissegundos

const normalizarLoading = (texto) =>
  texto.normalize("NFD").replace(/\p{Diacritic}/gu, "")
    .toLowerCase().trim().replace(/\s+/g, " ");

function mostrarTelaLoading() {
  const overlay = document.createElement("div");
  overlay.id = "loading";
  overlay.setAttribute("role", "status");
  overlay.innerHTML = `
    <div class="coracao-pulsando">♥</div>
    <p>Conferindo se é você mesmo...</p>
  `;
  document.body.appendChild(overlay);
  requestAnimationFrame(() => overlay.classList.add("visivel"));
}

// Fase de captura na janela: executa antes dos listeners do formulário (script.js)
window.addEventListener("submit", (e) => {
  const form = e.target;
  if (form.id !== "form-entrada") return;

  const resposta = form.querySelector("#nome").value;
  if (normalizarLoading(resposta) !== normalizarLoading(NOME_CORRETO_LOADING)) {
    return; // nome errado: deixa o script.js mostrar a mensagem de erro
  }

  e.preventDefault();
  e.stopImmediatePropagation(); // impede o script.js de redirecionar na hora

  form.querySelector("button[type='submit']").disabled = true;
  form.classList.add("saindo");
  mostrarTelaLoading();

  setTimeout(() => {
    window.location.href = DESTINO_LOADING;
  }, TEMPO_LOADING);
}, true);