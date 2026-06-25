const cardsData = [
    {
        id: 0,
        icon: "🎨",
        name: "Artista",
        riddle: "Con pincel y con color, pinto un mundo de esplendor. ¿Quién soy?",
        q1: "¿Qué usa el artista para pintar? (Señálalo en la tarjeta)",
        q3: "¿Qué es lo que más te gusta crear cuando eres un artista y por qué?"
    },
    {
        id: 1,
        icon: "🏛️",
        name: "Museo",
        riddle: "Guardo cuadros y esculturas, ¡cuántas bellas aventuras!",
        q1: "¿A dónde fuimos a ver los cuadros hermosos?",
        q3: "Si tuvieras tu propio museo, ¿qué tipo de obras exhibirías en él?"
    },
    {
        id: 2,
        icon: "file:///C:/Users/LENOVO/.gemini/antigravity/brain/e7160b84-0038-43b7-9b91-e954921bf2e9/frida_kahlo_1782349521480.png",
        name: "Frida Kahlo",
        riddle: "Con flores en el cabello y pintando su dolor, hizo su rostro muy bello con muchísimo color.",
        q1: "¿Qué tiene Frida en la cabeza?",
        q3: "¿Por qué crees que Frida pintaba tantos autorretratos?"
    },
    {
        id: 3,
        icon: "🖼️",
        name: "Autorretrato",
        riddle: "Me miro en el espejo y pinto mi reflejo.",
        q1: "¿Puedes señalar dónde están tus ojos y tu boca en tu dibujo?",
        q3: "¿Qué colores elegiste para tu rostro y cómo te hacen sentir?"
    },
    {
        id: 4,
        icon: "file:///C:/Users/LENOVO/.gemini/antigravity/brain/e7160b84-0038-43b7-9b91-e954921bf2e9/jose_velasco_1782349564423.png",
        name: "José María Velasco",
        riddle: "Montañas y volcanes pintó con gran amor, los paisajes de México llenos de color.",
        q1: "¿Ves las montañas en este paisaje?",
        q3: "¿Cómo podrías pintar el lugar donde vives tú? ¿Qué le pondrías?"
    },
    {
        id: 5,
        icon: "🗿",
        name: "Escultura",
        riddle: "Con barro, masa o plastilina, le doy forma a una figura muy fina.",
        q1: "¿Tu escultura es dura o suavecita?",
        q3: "Explica cómo lograste darle forma a tu escultura, ¿qué técnicas usaste?"
    },
    {
        id: 6,
        icon: "file:///C:/Users/LENOVO/.gemini/antigravity/brain/e7160b84-0038-43b7-9b91-e954921bf2e9/diego_rivera_1782349548843.png",
        name: "Mural (Rivera)",
        riddle: "En una pared muy grande pinto a la gente pasar, Diego Rivera me hizo para poder admirar.",
        q1: "¿El mural que vimos es grande o pequeño?",
        q3: "¿Qué historia intentarías contar si pintaras un mural en nuestra escuela?"
    },
    {
        id: 7,
        icon: "🫧",
        name: "Burbujas de Color",
        riddle: "Vuelo por el aire, redonda y brillante, dejo una mancha de color fascinante.",
        q1: "¿De qué color es la burbuja que atrapaste?",
        q3: "¿Qué pasa cuando los colores de dos burbujas diferentes se mezclan en el papel?"
    },
    {
        id: 8,
        icon: "🎸🥁🎺",
        name: "Instrumentos",
        riddle: "Si me tocas, sueno fuerte, y hago bailar a la gente.",
        q1: "¿Cómo suenan estos instrumentos? (¡Haz el sonido!)",
        q3: "¿Cómo construiste tu instrumento y por qué elegiste esos materiales?"
    },
    {
        id: 9,
        icon: "file:///C:/Users/LENOVO/.gemini/antigravity/brain/e7160b84-0038-43b7-9b91-e954921bf2e9/mariachi_band_1782349578245.png",
        name: "Mariachi",
        riddle: "Con sombrero y trompetas, canto fuerte y con pasión, alegro cualquier fiesta.",
        q1: "¿Qué instrumento ves que toca el mariachi?",
        q3: "¿Qué sientes al escuchar la música de mariachi y en qué eventos la has escuchado?"
    },
    {
        id: 10,
        icon: "🎭",
        name: "Teatro",
        riddle: "Se abre el telón, empieza la función, cuento una historia con mucha emoción.",
        q1: "¿Te gustó la obra de teatro? ¿Te hizo reír o llorar?",
        q3: "¿Qué personaje interpretarías tú en una obra de teatro y qué dirías?"
    },
    {
        id: 11,
        icon: "file:///C:/Users/LENOVO/.gemini/antigravity/brain/e7160b84-0038-43b7-9b91-e954921bf2e9/hand_puppet_1782349591874.png",
        name: "Títere",
        riddle: "Con mi mano cobro vida, hablo, bailo y me emociono. En el teatro yo resueno.",
        q1: "¿Tu títere está feliz o triste? (¡Hazlo moverse!)",
        q3: "Inventa una historia corta que tu títere nos pueda contar. ¿De qué se trata?"
    }
];

// 4 Diferentes configuraciones de tablero (6 cartas cada uno)
const boardConfigs = [
    [0, 2, 4, 5, 9, 10], // Tablero 1
    [1, 3, 6, 7, 8, 11], // Tablero 2
    [0, 1, 3, 5, 7, 9],  // Tablero 3
    [2, 4, 6, 8, 10, 11] // Tablero 4
];

// Estado del Juego
let deck = [];
let drawnCards = new Set();
let markedCells = [];

// Referencias DOM
const btnDraw = document.getElementById('btn-draw');
const btnRestart = document.getElementById('btn-restart');
const currentCardContainer = document.getElementById('current-card-container');
const cardsCountEl = document.getElementById('cards-count');
const boardsContainer = document.getElementById('boards-container');
const callerCardTemplate = document.getElementById('caller-card-template').innerHTML;
const victoryModal = document.getElementById('victory-modal');
const btnPlayAgain = document.getElementById('btn-play-again');
const loteriaAlert = document.getElementById('loteria-alert');
const feedbackMessage = document.getElementById('feedback-message');
const victoryText = document.getElementById('victory-text');

let feedbackTimeout;

// Iniciar juego directamente al cargar
document.addEventListener('DOMContentLoaded', startGame);
btnDraw.addEventListener('click', drawCard);
btnRestart.addEventListener('click', startGame);
btnPlayAgain.addEventListener('click', startGame);

function startGame() {
    // Preparar estado
    deck = [...cardsData];
    shuffleArray(deck);
    drawnCards.clear();
    markedCells = [new Set(), new Set(), new Set(), new Set()]; // Un Set por cada tablero
    
    // UI Updates
    cardsCountEl.textContent = deck.length;
    currentCardContainer.innerHTML = '<div class="placeholder-text">Presiona "Sacar Carta" para comenzar...</div>';
    btnDraw.disabled = false;
    btnDraw.textContent = "Sacar Carta 🎴";
    loteriaAlert.classList.add('hidden');
    victoryModal.classList.add('hidden');
    feedbackMessage.className = 'feedback-msg'; // Reset class
    feedbackMessage.textContent = '¡Comienza el juego!';
    
    renderBoards();
}

function renderBoards() {
    boardsContainer.innerHTML = '';
    
    boardConfigs.forEach((config, boardIndex) => {
        // Crear contenedor para este tablero
        const boardWrapper = document.createElement('div');
        boardWrapper.className = 'board-wrapper';
        boardWrapper.innerHTML = `<h3 class="board-title-label">Tablero ${boardIndex + 1}</h3>`;
        
        const lotteryBoard = document.createElement('div');
        lotteryBoard.className = 'lottery-board';
        
        config.forEach(cardId => {
            const card = cardsData.find(c => c.id === cardId);
            const isImg = card.icon.startsWith('http') || card.icon.startsWith('file');
            const iconHtml = isImg ? `<img src="${card.icon}" alt="${card.name}" class="cell-img">` : `<div class="cell-emoji">${card.icon}</div>`;
            
            const cell = document.createElement('div');
            cell.className = 'board-cell';
            cell.setAttribute('data-id', card.id);
            
            cell.innerHTML = `
                ${iconHtml}
                <div class="cell-name">${card.name}</div>
                <div class="marker"></div>
            `;
            
            cell.addEventListener('click', () => handleCellClick(cell, card, boardIndex));
            lotteryBoard.appendChild(cell);
        });
        
        boardWrapper.appendChild(lotteryBoard);
        boardsContainer.appendChild(boardWrapper);
    });
}

function drawCard() {
    if (deck.length === 0) return;
    
    const card = deck.pop(); // Sacar la última (ya está barajado)
    drawnCards.add(card.id);
    cardsCountEl.textContent = deck.length;
    
    // Ocultar mensaje previo al sacar una carta nueva
    feedbackMessage.classList.remove('show');

    const isImg = card.icon.startsWith('http') || card.icon.startsWith('file');
    const iconHtml = isImg ? `<img src="${card.icon}" alt="${card.name}" class="card-img">` : `<div class="card-emoji">${card.icon}</div>`;

    // Animar la carta actual
    let html = callerCardTemplate
        .replace('{iconHtml}', iconHtml)
        .replace('{name}', card.name)
        .replace('{riddle}', card.riddle)
        .replace('{q1}', card.q1)
        .replace('{q3}', card.q3);
        
    currentCardContainer.innerHTML = html;
    
    if (deck.length === 0) {
        btnDraw.disabled = true;
        btnDraw.textContent = "No hay más cartas";
    }

    // Efecto visual en todos los tableros si la carta cantada está presente
    boardConfigs.forEach((config, boardIndex) => {
        if (config.includes(card.id)) {
            // Buscar la celda específica de ese tablero
            const wrapper = boardsContainer.children[boardIndex];
            const matchingCell = wrapper.querySelector(`.board-cell[data-id="${card.id}"]`);
            
            if (matchingCell && !markedCells[boardIndex].has(card.id)) {
                matchingCell.classList.add('matched-pulse');
                setTimeout(() => matchingCell.classList.remove('matched-pulse'), 500);
            }
        }
    });
}

function handleCellClick(cell, card, boardIndex) {
    // Verificar si la carta ya fue cantada
    if (drawnCards.has(card.id)) {
        if (!markedCells[boardIndex].has(card.id)) {
            // Marcar
            markedCells[boardIndex].add(card.id);
            cell.classList.add('marked');
            showFeedback(`¡Correcto! Marcaste a ${card.name} en el Tablero ${boardIndex + 1}.`, 'success');
            checkWin(boardIndex);
        } else {
            // Desmarcar por si hubo un error del niño
            markedCells[boardIndex].delete(card.id);
            cell.classList.remove('marked');
        }
    } else {
        // Feedback de error
        showFeedback(`¡Cuidado! El/La ${card.name} aún no ha salido.`, 'error');
        cell.style.transform = 'translate(5px, 0)';
        setTimeout(() => cell.style.transform = 'translate(-5px, 0)', 100);
        setTimeout(() => cell.style.transform = 'translate(0, 0)', 200);
    }
}

function showFeedback(msg, type) {
    feedbackMessage.textContent = msg;
    feedbackMessage.className = `feedback-msg show ${type}`;
    
    clearTimeout(feedbackTimeout);
    feedbackTimeout = setTimeout(() => {
        feedbackMessage.classList.remove('show');
    }, 3000);
}

function checkWin(boardIndex) {
    if (markedCells[boardIndex].size === boardConfigs[boardIndex].length) {
        loteriaAlert.textContent = `🎉 ¡LOTERÍA EN EL TABLERO ${boardIndex + 1}! 🎉`;
        loteriaAlert.classList.remove('hidden');
        
        victoryText.textContent = `¡Felicidades! Se ha completado el Tablero ${boardIndex + 1} de Artistas.`;
        
        setTimeout(() => {
            victoryModal.classList.remove('hidden');
        }, 1500);
    }
}

// Utilidad para barajar array (Fisher-Yates)
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}
