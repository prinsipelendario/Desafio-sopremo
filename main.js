let perguntasAtuais = [];
let currentQuestion = 0;
let qi = 0;
let timerInterval;
let tempoRestante = 0;
let pontosAcerto = 0;
let pontosErro = 0;
let dificuldadeAtual = "";

/* INICIAR JOGO */
function startGame(dificuldade) {

    dificuldadeAtual = dificuldade;
    currentQuestion = 0;
    qi = 0;

    document.getElementById("score").innerText = qi;
    document.getElementById("menu").style.display = "none";

    if (dificuldade === "facil") {
        perguntasAtuais = [...perguntasFacil];
        tempoRestante = 239;
        pontosAcerto = 10;
        pontosErro = -5;
    }

    if (dificuldade === "medio") {
        perguntasAtuais = [...perguntasMedio];
        tempoRestante = 600;
        pontosAcerto = 15;
        pontosErro = -10;
    }

    if (dificuldade === "dificil") {
        perguntasAtuais = [...perguntasDificil];
        tempoRestante = 1019;
        pontosAcerto = 25;
        pontosErro = -30;
    }

    perguntasAtuais = perguntasAtuais.sort(() => Math.random() - 0.5);

    iniciarTimer();
    mostrarPergunta();
}

/* MOSTRAR PERGUNTA */
function mostrarPergunta() {

    if (currentQuestion >= perguntasAtuais.length) {
        finalizarJogo();
        return;
    }

    let pergunta = perguntasAtuais[currentQuestion];
    document.getElementById("question").innerText = pergunta.pergunta;

    atualizarContadorPerguntas();

    let answersDiv = document.getElementById("answers");
    answersDiv.innerHTML = "";

    pergunta.opcoes.forEach((opcao, index) => {
        let btn = document.createElement("button");
        btn.innerText = opcao;
        btn.onclick = () => verificarResposta(index);
        answersDiv.appendChild(btn);
    });

    atualizarBarraProgresso();
}

/* VERIFICAR */
function verificarResposta(indexSelecionado) {

    let pergunta = perguntasAtuais[currentQuestion];
    let somAcerto = document.getElementById("somAcerto");
    let somErro = document.getElementById("somErro");

    if (indexSelecionado === pergunta.resposta) {
        qi += pontosAcerto;
        if (somAcerto) somAcerto.play();
    } else {
        qi += pontosErro;
        if (somErro) somErro.play();
    }

    document.getElementById("score").innerText = qi;

    currentQuestion++;
    mostrarPergunta();
}

/* CONTADOR */
function atualizarContadorPerguntas() {
    let total = perguntasAtuais.length;
    let numeroAtual = currentQuestion + 1;

    let contador = document.getElementById("contador-perguntas");
    if (contador) {
        contador.innerText = "Pergunta " + numeroAtual + " de " + total;
    }
}

/* BARRA */
function atualizarBarraProgresso() {
    let progresso = (currentQuestion / perguntasAtuais.length) * 100;
    let barra = document.getElementById("barra-progresso");
    if (barra) barra.style.width = progresso + "%";
}

/* TIMER */
function iniciarTimer() {
    atualizarTimer();

    timerInterval = setInterval(() => {
        tempoRestante--;
        atualizarTimer();

        if (tempoRestante <= 0) {
            finalizarJogo();
        }
    }, 1000);
}

function atualizarTimer() {
    let minutos = Math.floor(tempoRestante / 60);
    let segundos = tempoRestante % 60;

    minutos = minutos < 10 ? "0" + minutos : minutos;
    segundos = segundos < 10 ? "0" + segundos : segundos;

    document.getElementById("timer").innerText = minutos + ":" + segundos;
}

/* TÍTULO */
function calcularTitulo(qiFinal) {
    if (qiFinal <= 50) return "Inteligência Baixa";
    if (qiFinal <= 100) return "Inteligência Média";
    if (qiFinal <= 150) return "Inteligente";
    if (qiFinal <= 180) return "Mestre";
    if (qiFinal <= 210) return "Pensador Supremo";
    if (qiFinal <= 300) return "Génio";
    return "Lendário";
}

/* FINALIZAR */
function finalizarJogo() {

    clearInterval(timerInterval);

    let titulo = calcularTitulo(qi);

    alert("Fim do jogo!\n\nQI Final: " + qi + "\nTítulo: " + titulo);

    salvarRanking(titulo);

    document.getElementById("menu").style.display = "block";
    document.getElementById("question").innerText = "";
    document.getElementById("answers").innerHTML = "";
}

/* RANKING */
function salvarRanking(titulo) {

    let nome = prompt("Digite seu nome para o ranking:");
    if (!nome) return;

    let chaveRanking = "ranking_" + dificuldadeAtual;
    let ranking = JSON.parse(localStorage.getItem(chaveRanking)) || [];

    ranking.push({ nome: nome, qi: qi, titulo: titulo });

    ranking.sort((a, b) => b.qi - a.qi);
    ranking = ranking.slice(0, 5);

    localStorage.setItem(chaveRanking, JSON.stringify(ranking));
}

function abrirRanking() {
    document.getElementById("ranking-container").style.display = "block";
    carregarRanking("facil");
    carregarRanking("medio");
    carregarRanking("dificil");
}

function fecharRanking() {
    document.getElementById("ranking-container").style.display = "none";
}

function carregarRanking(dificuldade) {

    let chaveRanking = "ranking_" + dificuldade;
    let ranking = JSON.parse(localStorage.getItem(chaveRanking)) || [];

    let lista = document.getElementById("ranking-" + dificuldade);
    lista.innerHTML = "";

    if (ranking.length === 0) {
        lista.innerHTML = "<li>Nenhum jogador ainda</li>";
        return;
    }

    ranking.forEach((player, index) => {

        let li = document.createElement("li");

        let medalha = "";
        if (index === 0) medalha = "🥇 ";
        if (index === 1) medalha = "🥈 ";
        if (index === 2) medalha = "🥉 ";

        li.innerText = medalha + player.nome + 
                       " - " + player.qi + " QI" +
                       (player.titulo ? " - " + player.titulo : "");

        lista.appendChild(li);
    });
}

function restartGame() {
    location.reload();
}

window.onload = function() {
    setTimeout(() => {
        document.getElementById("game-container").style.display = "block";
    }, 2800);
};