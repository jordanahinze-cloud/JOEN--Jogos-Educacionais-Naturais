// Lista dos 4 jogos do teu projeto JOEN
const meusJogos = [
    { 
        titulo: "Trator Reflorestador", 
        emoji: "🚜",
        desc: "Pilote um trator ecológico para recuperar áreas desmatadas em tempo recorde." 
    },
    { 
        titulo: "Coleta Seletiva", 
        emoji: "♻️",
        desc: "Separe embalagens e resíduos nas respectivas lixeiras." 
    },
    { 
        titulo: "Mestre do Hectare", 
        emoji: "📐",
        desc: "Calcule a distribuição perfeita de plantio para máxima eficiência agrícola." 
    },
    { 
        titulo: "Lab de Sementes", 
        emoji: "🧪",
        desc: "Plante e regue sementes de acordo com suas características." 
    }
];

// Adiciona um evento para escutar os cliques nas caixinhas de tarefas
document.querySelectorAll('.task-checkbox').forEach(checkbox => {
    checkbox.addEventListener('change', function() {
        const taskItem = this.closest('.task-item');
        if (this.checked) {
            taskItem.classList.add('completed'); // Ativa o efeito do CSS
        } else {
            taskItem.classList.remove('completed'); // Desativa o efeito
        }
    });
});

// Função responsável por desenhar os jogos na tela de forma organizada
function renderizarJogos() {
    const grid = document.getElementById('games-grid');
    if (!grid) return;
    
    grid.innerHTML = ''; // Garante que a grelha começa limpa
    
    meusJogos.forEach(jogo => {
        const card = document.createElement('div');
        card.className = 'game-card';
        card.innerHTML = `
            <div class="game-preview">
                ${jogo.emoji}
                <span>Visualização do Jogo</span>
            </div>
            <div class="game-card-footer">
                <h3 class="game-card-title">${jogo.titulo}</h3>
            </div>
            <div class="game-overlay">
                <h3 class="overlay-title">${jogo.emoji} ${jogo.titulo}</h3>
                <p class="overlay-desc">${jogo.desc}</p>
                <button class="play-button" onclick="iniciarJogo('${jogo.titulo}')">Jogar Agora</button>
            </div>
        `;
        grid.appendChild(card);
    });
}

// Função simulada para quando o jogador clica para jogar
function iniciarJogo(nomeDoJogo) {
    console.log(`Iniciando o jogo: ${nomeDoJogo}`);
    // No futuro, podes redirecionar o utilizador para a página do jogo real!
}

// Dispara a criação dos jogos assim que a página carregar por completo
window.onload = function() {
    renderizarJogos();
};
