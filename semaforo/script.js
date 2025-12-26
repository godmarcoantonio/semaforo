let canvas1 = document.getElementById("canvas1"); 
let contexto1 = canvas1.getContext("2d");

// Define um raio comum para os círculos
const raio = 30;
const corApagada = "black"; // Cor para as luzes não ativas

// Posições e cores de cada luz
const luzes = [
    { x: 50, y: 50, cor: "green" },  // Luz 0 (Verde)
    { x: 120, y: 50, cor: "yellow" }, // Luz 1 (Amarela)
    { x: 190, y: 50, cor: "red" }     // Luz 2 (Vermelha)
];

// Define os estados: qual luz está acesa e por quanto tempo (em milissegundos)
const estados = [
    { luzIndex: 0, duracao: 2000 }, // Estado 1: Verde por 2 segundos
    { luzIndex: 1, duracao: 1000 }, // Estado 2: Amarelo por 1 segundo
    { luzIndex: 2, duracao: 2000 }  // Estado 3: Vermelho por 2 segundos
];

let estadoAtualIndex = 0;

/**
 * Desenha um único círculo no canvas.
 */
function desenharCirculo(x, y, cor) {
    contexto1.beginPath();
    contexto1.fillStyle = cor;
    contexto1.arc(x, y, raio, 0, 2 * Math.PI);
    contexto1.fill();
}

/**
 * Desenha o semáforo inteiro, acendendo a luz correta.
 * @param {number} indiceLuzAcesa - O índice da luz que deve estar acesa.
 */
function desenharSemaforo(indiceLuzAcesa) {
    contexto1.clearRect(0, 0, canvas1.width, canvas1.height); // Limpa o canvas

    luzes.forEach((luz, index) => {
        const cor = (index === indiceLuzAcesa) ? luz.cor : corApagada;
        desenharCirculo(luz.x, luz.y, cor);
    });
}

function cicloSemaforo() {
    const estadoAtual = estados[estadoAtualIndex];
    desenharSemaforo(estadoAtual.luzIndex);

    // Avança para o próximo estado, voltando ao início se necessário (loop)
    estadoAtualIndex = (estadoAtualIndex + 1) % estados.length;

    // Agenda a próxima chamada desta função após a duração do estado atual
    setTimeout(cicloSemaforo, estadoAtual.duracao);
}

// Inicia o ciclo do semáforo
cicloSemaforo();
