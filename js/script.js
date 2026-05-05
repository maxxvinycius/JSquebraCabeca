// ================================
// CAPTURA DOS ELEMENTOS
// ================================

const botaoAtivar = document.getElementById("btnAtivar");
const btnResetar = document.getElementById("btnResetar");

const peca = document.getElementById("peca");
const statusTexto = document.getElementById("statusTexto");

const iconePeca = document.getElementById("iconePeca");
const tituloPeca = document.getElementById("tituloPeca");
const textoPeca = document.getElementById("textoPeca");


// ================================
// ESTADO DA APLICAÇÃO
// ================================

let pecaAtivada = false;


// ================================
// ATIVAR PEÇA
// ================================

botaoAtivar.addEventListener("click", function () {

  if (pecaAtivada === false) {

    // muda classe
    peca.classList.remove("bloqueada");
    peca.classList.add("ativa");

    // status
    statusTexto.innerText = "Ativada";
    statusTexto.style.color = "#22c55e";

    // conteúdo da peça
    iconePeca.innerText = "🧩";
    tituloPeca.innerText = "Peça Ativada";
    textoPeca.innerText = "Parabéns! Clique para ir para a próxima peça.";

    // botão
    botaoAtivar.innerText = "Peça Ativada";
    botaoAtivar.disabled = true;

    // deixa clicável
    peca.style.cursor = "pointer";

    // atualiza estado
    pecaAtivada = true;
  }

});


// ================================
// IR PARA PRÓXIMA PÁGINA
// ================================

peca.addEventListener("click", function () {

  if (pecaAtivada === true) {
    window.location.href = "html2.html";
  }

});


// ================================
// RESETAR / BLOQUEAR DE NOVO
// ================================

btnResetar.addEventListener("click", function () {

  // volta classe
  peca.classList.remove("ativa");
  peca.classList.add("bloqueada");

  // status
  statusTexto.innerText = "Bloqueada";
  statusTexto.style.color = "";

  // conteúdo original
  iconePeca.innerText = "🔒";
  tituloPeca.innerText = "Peça Bloqueada";
  textoPeca.innerText = "Aguardando interação...";

  // botão ativar
  botaoAtivar.innerText = "Ativar Peça";
  botaoAtivar.disabled = false;

  // tira clique visual
  peca.style.cursor = "default";

  // estado
  pecaAtivada = false;

});