// Estado del juego
let currentLevel = 0;
let gameStarted = false;

// Sistema de música
let audioContext;
let backgroundMusic = null;
let musicPlaying = false;
let musicNodes = [];

// Respuestas correctas para cada nivel
const answers = {
    level1: ['jinx', 'JINX', 'Jinx'],
    level3: [2525, '2525'],
    level5: ['el invocador y jugador viene al rift llegó para el martín vencedor', 'EL INVOCADOR Y JUGADOR VIENE AL RIFT LLEGÓ PARA EL MARTÍN VENCEDOR'],
    level7: [6780, '6780']
};

// Estados de los puzzles
let runeOrder = [];
let objectiveOrder = [];
let skillMatches = {};

// Inicialización del juego
document.addEventListener('DOMContentLoaded', function() {
    initializeGame();
});

function initializeGame() {
    // Inicializar sistema de música
    initializeMusic();
    
    // Botón de inicio
    document.getElementById('start-btn').addEventListener('click', startGame);
    
    // Botones de verificación de cada nivel
    document.getElementById('level1-btn').addEventListener('click', checkLevel1);
    document.getElementById('level2-btn').addEventListener('click', checkLevel2);
    document.getElementById('level3-btn').addEventListener('click', checkLevel3);
    document.getElementById('level4-btn').addEventListener('click', checkLevel4);
    document.getElementById('level5-btn').addEventListener('click', checkLevel5);
    document.getElementById('level6-btn').addEventListener('click', checkLevel6);
    document.getElementById('level7-btn').addEventListener('click', checkLevel7);
    
    // Botón de reinicio
    document.getElementById('restart-btn').addEventListener('click', restartGame);
    
    // Botón de reset flotante
    document.getElementById('reset-game').addEventListener('click', resetToStart);
    
    // Inicializar puzzles interactivos
    initializeRunePuzzle();
    initializeObjectivePuzzle();
    initializeSkillMatching();
    
    // Permitir Enter para enviar respuestas
    setupEnterKeyListeners();
}

function setupEnterKeyListeners() {
    const inputs = ['level1-input', 'level3-input', 'level5-input', 'level7-input'];
    const buttons = ['level1-btn', 'level3-btn', 'level5-btn', 'level7-btn'];
    
    inputs.forEach((inputId, index) => {
        document.getElementById(inputId).addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                document.getElementById(buttons[index]).click();
            }
        });
    });
}

function startGame() {
    gameStarted = true;
    currentLevel = 1;
    showScreen('level1');
    addGameSound('start');
}

function showScreen(screenId) {
    // Ocultar todas las pantallas
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    
    // Mostrar la pantalla solicitada
    document.getElementById(screenId).classList.add('active');
    
    // Manejar visibilidad del botón de reset
    const resetBtn = document.getElementById('reset-button');
    if (screenId === 'start-screen') {
        resetBtn.classList.remove('show');
    } else {
        resetBtn.classList.add('show');
    }
    
    // Scroll al top
    window.scrollTo(0, 0);
}

// NIVEL 1: Conocimiento de Campeones
function checkLevel1() {
    const userAnswer = document.getElementById('level1-input').value.trim();
    const feedback = document.getElementById('level1-feedback');
    
    if (answers.level1.includes(userAnswer)) {
        showFeedback(feedback, '¡Correcto! Jinx, la Artillera Revoltosa. Su risa maniatica resuena en toda Zaun.', 'success');
        setTimeout(() => {
            currentLevel = 2;
            showScreen('level2');
            addGameSound('success');
        }, 2000);
    } else {
        showFeedback(feedback, 'Incorrecto. Piensa en una yordle explosiva de Zaun...', 'error');
        addGameSound('error');
    }
}

// NIVEL 2: Maestría de Runas
function initializeRunePuzzle() {
    const runeItems = document.querySelectorAll('.rune-item');
    const runeSlots = document.querySelectorAll('.rune-slot');
    
    runeItems.forEach(item => {
        item.draggable = true;
        item.addEventListener('dragstart', handleDragStart);
        item.addEventListener('click', handleRuneClick);
    });
    
    runeSlots.forEach(slot => {
        slot.addEventListener('dragover', handleDragOver);
        slot.addEventListener('drop', handleDrop);
        slot.addEventListener('click', handleSlotClick);
    });
}

let draggedElement = null;
let selectedRune = null;

function handleDragStart(e) {
    draggedElement = e.target;
    e.target.classList.add('dragging');
}

function handleDragOver(e) {
    e.preventDefault();
}

function handleDrop(e) {
    e.preventDefault();
    const slot = e.target;
    
    if (slot.classList.contains('rune-slot') && draggedElement) {
        // Limpiar slot si ya tiene contenido
        if (slot.classList.contains('filled')) {
            const existingRune = slot.querySelector('.rune-item');
            if (existingRune) {
                document.getElementById('rune-options').appendChild(existingRune);
            }
        }
        
        // Añadir nueva runa al slot
        slot.appendChild(draggedElement.cloneNode(true));
        slot.classList.add('filled');
        
        // Remover runa original
        draggedElement.remove();
        draggedElement.classList.remove('dragging');
        draggedElement = null;
        
        updateRuneOrder();
    }
}

function handleRuneClick(e) {
    // Remover selección anterior
    document.querySelectorAll('.rune-item').forEach(item => {
        item.style.border = '2px solid rgba(200, 155, 60, 0.3)';
    });
    
    // Seleccionar nueva runa
    selectedRune = e.target;
    selectedRune.style.border = '2px solid #c89b3c';
}

function handleSlotClick(e) {
    const slot = e.target;
    
    if (selectedRune && slot.classList.contains('rune-slot')) {
        // Limpiar slot si ya tiene contenido
        if (slot.classList.contains('filled')) {
            const existingRune = slot.querySelector('.rune-item');
            if (existingRune) {
                document.getElementById('rune-options').appendChild(existingRune);
            }
        }
        
        // Añadir nueva runa al slot
        slot.appendChild(selectedRune.cloneNode(true));
        slot.classList.add('filled');
        
        // Remover runa original y selección
        selectedRune.remove();
        selectedRune = null;
        
        updateRuneOrder();
    }
}

function updateRuneOrder() {
    runeOrder = [];
    document.querySelectorAll('.rune-slot').forEach(slot => {
        if (slot.classList.contains('filled')) {
            const rune = slot.querySelector('.rune-item');
            if (rune) {
                runeOrder.push(parseInt(rune.dataset.order));
            }
        } else {
            runeOrder.push(null);
        }
    });
}

function checkLevel2() {
    const feedback = document.getElementById('level2-feedback');
    const correctOrder = [1, 2, 3, 4];
    
    updateRuneOrder();
    
    if (JSON.stringify(runeOrder) === JSON.stringify(correctOrder)) {
        showFeedback(feedback, '¡Perfecto! Has dominado las runas como un verdadero invocador.', 'success');
        setTimeout(() => {
            currentLevel = 3;
            showScreen('level3');
            addGameSound('success');
        }, 2000);
    } else {
        showFeedback(feedback, 'El orden no es correcto. Recuerda: Tiempo de Carga es la piedra angular para un ADC.', 'error');
        addGameSound('error');
    }
}

// NIVEL 3: Forja de Objetos
function checkLevel3() {
    const userAnswer = parseInt(document.getElementById('level3-input').value);
    const feedback = document.getElementById('level3-feedback');
    
    if (answers.level3.includes(userAnswer)) {
        showFeedback(feedback, '¡Excelente cálculo! 2525 oro por el Filo Infinito. Un objeto legendario.', 'success');
        setTimeout(() => {
            currentLevel = 4;
            showScreen('level4');
            addGameSound('success');
        }, 2000);
    } else {
        showFeedback(feedback, 'Revisa tus cálculos. Suma: 1300 + 800 + 425 = ?', 'error');
        addGameSound('error');
    }
}

// NIVEL 4: Estrategia del Mapa
function initializeObjectivePuzzle() {
    const objectives = document.querySelectorAll('.objective');
    const orderSlots = document.querySelectorAll('.order-slot');
    
    objectives.forEach(obj => {
        obj.addEventListener('click', handleObjectiveClick);
    });
}

let selectedObjective = null;

function handleObjectiveClick(e) {
    // Remover selección anterior
    document.querySelectorAll('.objective').forEach(obj => {
        obj.style.backgroundColor = 'rgba(70, 55, 20, 0.6)';
    });
    
    // Seleccionar objetivo
    selectedObjective = e.target;
    selectedObjective.style.backgroundColor = 'rgba(200, 155, 60, 0.3)';
    
    // Añadir a la primera posición disponible
    const emptySlot = document.querySelector('.order-slot:not(.filled)');
    if (emptySlot) {
        emptySlot.textContent = selectedObjective.textContent;
        emptySlot.dataset.priority = selectedObjective.dataset.priority;
        emptySlot.classList.add('filled');
        
        // Remover objetivo de la lista
        selectedObjective.style.display = 'none';
        selectedObjective = null;
        
        updateObjectiveOrder();
    }
}

function updateObjectiveOrder() {
    objectiveOrder = [];
    document.querySelectorAll('.order-slot').forEach(slot => {
        if (slot.classList.contains('filled')) {
            objectiveOrder.push(parseInt(slot.dataset.priority));
        }
    });
}

function checkLevel4() {
    const feedback = document.getElementById('level4-feedback');
    const correctOrder = [1, 2, 3, 4];
    
    updateObjectiveOrder();
    
    if (JSON.stringify(objectiveOrder) === JSON.stringify(correctOrder)) {
        showFeedback(feedback, '¡Estrategia perfecta! Conoces las prioridades de los objetivos del mapa.', 'success');
        setTimeout(() => {
            currentLevel = 5;
            showScreen('level5');
            addGameSound('success');
        }, 2000);
    } else {
        showFeedback(feedback, 'Revisa las prioridades. Barón Nashor debe ser tu primera prioridad en late game.', 'error');
        addGameSound('error');
        // Resetear el puzzle
        resetObjectivePuzzle();
    }
}

function resetObjectivePuzzle() {
    setTimeout(() => {
        document.querySelectorAll('.order-slot').forEach(slot => {
            slot.classList.remove('filled');
            slot.textContent = slot.textContent.includes('º') ? slot.textContent : slot.textContent.replace(/🐉|👑|🦅|🏔️/g, '').trim() + 'º Prioridad';
            delete slot.dataset.priority;
        });
        
        document.querySelectorAll('.objective').forEach(obj => {
            obj.style.display = 'block';
            obj.style.backgroundColor = 'rgba(70, 55, 20, 0.6)';
        });
        
        objectiveOrder = [];
    }, 1500);
}

// NIVEL 5: Cifrado César
function checkLevel5() {
    const userAnswer = document.getElementById('level5-input').value.trim().toLowerCase();
    const feedback = document.getElementById('level5-feedback');
    
    // Decodificar automáticamente para verificar
    const encodedText = "Ej vjuvtjsep k uqpfetm vjutq ql pjmt jdmklf hjtm el rjdqstp vtexjtjm";
    const decodedText = caesarDecode(encodedText, 2);
    
    if (answers.level5.some(answer => answer.toLowerCase() === userAnswer) || 
        decodedText.toLowerCase() === userAnswer) {
        showFeedback(feedback, '¡INCREÍBLE! Has decodificado el mensaje secreto de los antiguos invocadores.', 'success');
        setTimeout(() => {
            currentLevel = 6;
            showScreen('level6');
            addGameSound('success');
        }, 2000);
    } else {
        showFeedback(feedback, 'El mensaje no es correcto. Recuerda: cada letra está desplazada 2 posiciones hacia adelante.', 'error');
        addGameSound('error');
        
        // Dar una pista adicional
        setTimeout(() => {
            const hintFeedback = `Pista: La primera palabra decodificada es "el"`;
            showFeedback(feedback, hintFeedback, 'error');
        }, 3000);
    }
}

// Función para decodificar César
function caesarDecode(text, shift) {
    return text.split('').map(char => {
        if (char.match(/[a-zA-Z]/)) {
            const isUpperCase = char === char.toUpperCase();
            const charCode = char.toLowerCase().charCodeAt(0);
            const shifted = ((charCode - 97 - shift + 26) % 26) + 97;
            const result = String.fromCharCode(shifted);
            return isUpperCase ? result.toUpperCase() : result;
        }
        return char;
    }).join('');
}

// NIVEL 6: Maestría de Habilidades
function initializeSkillMatching() {
    const skillItems = document.querySelectorAll('.skill-item');
    const championSlots = document.querySelectorAll('.champion-slot');
    
    skillItems.forEach(skill => {
        skill.addEventListener('click', handleSkillClick);
    });
    
    championSlots.forEach(slot => {
        slot.addEventListener('click', handleChampionSlotClick);
    });
}

let selectedSkill = null;

function handleSkillClick(e) {
    // Remover selección anterior
    document.querySelectorAll('.skill-item').forEach(skill => {
        skill.classList.remove('selected');
    });
    
    // Seleccionar nueva habilidad
    selectedSkill = e.target;
    selectedSkill.classList.add('selected');
}

function handleChampionSlotClick(e) {
    const slot = e.target;
    
    if (selectedSkill && slot.classList.contains('champion-slot')) {
        const skillChampion = selectedSkill.dataset.champion;
        const slotChampion = slot.dataset.champion;
        
        // Limpiar slot si ya tiene contenido
        if (slot.classList.contains('filled')) {
            // Devolver la habilidad anterior a la lista
            const existingSkill = Object.keys(skillMatches).find(key => skillMatches[key] === slotChampion);
            if (existingSkill) {
                delete skillMatches[existingSkill];
                document.querySelector(`[data-champion="${existingSkill}"].skill-item`).style.display = 'flex';
            }
        }
        
        // Verificar si la combinación es correcta
        if (skillChampion === slotChampion) {
            slot.classList.add('matched', 'filled');
            slot.textContent = `✓ ${slot.dataset.champion}`;
            skillMatches[skillChampion] = slotChampion;
            selectedSkill.style.display = 'none';
        } else {
            slot.classList.add('filled');
            slot.classList.remove('matched');
            slot.textContent = `✗ ${selectedSkill.textContent.split(' ')[1]} → ${slot.dataset.champion}`;
            skillMatches[skillChampion] = slotChampion;
            selectedSkill.style.display = 'none';
        }
        
        selectedSkill.classList.remove('selected');
        selectedSkill = null;
    }
}

function checkLevel6() {
    const feedback = document.getElementById('level6-feedback');
    const correctMatches = {
        'yasuo': 'yasuo',
        'azir': 'azir',
        'zed': 'zed',
        'katarina': 'katarina'
    };
    
    const matchedCount = Object.keys(skillMatches).filter(skill => 
        skillMatches[skill] === correctMatches[skill]
    ).length;
    
    if (matchedCount === 4) {
        showFeedback(feedback, '¡Perfecto! Dominas las habilidades definitivas como un verdadero maestro.', 'success');
        setTimeout(() => {
            currentLevel = 7;
            showScreen('level7');
            addGameSound('success');
        }, 2000);
    } else {
        showFeedback(feedback, `Solo ${matchedCount}/4 combinaciones correctas. Revisa las habilidades definitivas.`, 'error');
        addGameSound('error');
        // Resetear el puzzle
        setTimeout(() => resetSkillMatching(), 1500);
    }
}

function resetSkillMatching() {
    skillMatches = {};
    
    document.querySelectorAll('.skill-item').forEach(skill => {
        skill.style.display = 'flex';
        skill.classList.remove('selected');
    });
    
    document.querySelectorAll('.champion-slot').forEach(slot => {
        slot.classList.remove('matched', 'filled');
        slot.textContent = slot.dataset.champion;
    });
}

// NIVEL 7: Desafío Supremo
function checkLevel7() {
    const userAnswer = parseInt(document.getElementById('level7-input').value);
    const feedback = document.getElementById('level7-feedback');
    
    // Cálculo: 180 minions × 21 oro + 4 kills × 300 oro + 2 torres × 650 oro + 500 oro inicial
    // = 3780 + 1200 + 1300 + 500 = 6780
    const correctAnswer = 6780;
    
    if (userAnswer === correctAnswer) {
        showFeedback(feedback, '¡EXCELENTE! Tu cálculo es perfecto. Has demostrado ser un verdadero estratega.', 'success');
        setTimeout(() => {
            showScreen('victory-screen');
            addGameSound('victory');
            triggerVictoryEffects();
        }, 2000);
    } else {
        showFeedback(feedback, `Incorrecto. Revisa el cálculo: Minions (180×21) + Kills (4×300) + Torres (2×650) + Oro inicial (500)`, 'error');
        addGameSound('error');
    }
}

// Funciones de utilidad
function showFeedback(element, message, type) {
    element.textContent = message;
    element.className = `feedback ${type}`;
    element.style.opacity = '1';
}

function addGameSound(type) {
    // Crear contexto de audio para efectos de sonido
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        let frequency;
        
        switch(type) {
            case 'success':
                frequency = 800;
                break;
            case 'error':
                frequency = 300;
                break;
            case 'start':
                frequency = 600;
                break;
            case 'victory':
                playVictorySound(audioContext);
                return;
            default:
                frequency = 500;
        }
        
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.setValueAtTime(frequency, audioContext.currentTime);
        oscillator.type = 'sine';
        
        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.5);
    } catch (error) {
        console.log('Audio not supported');
    }
}

function playVictorySound(audioContext) {
    // Secuencia de notas para la victoria
    const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
    
    notes.forEach((freq, index) => {
        setTimeout(() => {
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);
            
            oscillator.frequency.setValueAtTime(freq, audioContext.currentTime);
            oscillator.type = 'triangle';
            
            gainNode.gain.setValueAtTime(0.4, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.6);
            
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.6);
        }, index * 200);
    });
}

function triggerVictoryEffects() {
    // Crear partículas de celebración
    createParticles();
    
    // Animación del emblema
    const emblem = document.querySelector('.rank-emblem');
    emblem.style.animation = 'bounce 1s infinite';
    
    // Efectos de texto brillante
    const title = document.querySelector('.victory-title');
    title.style.animation = 'glow 2s ease-in-out infinite alternate';
}

function createParticles() {
    const colors = ['#c89b3c', '#f0e6d2', '#0596aa', '#4caf50'];
    
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const particle = document.createElement('div');
            particle.style.position = 'fixed';
            particle.style.left = Math.random() * window.innerWidth + 'px';
            particle.style.top = '-10px';
            particle.style.width = '6px';
            particle.style.height = '6px';
            particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            particle.style.borderRadius = '50%';
            particle.style.pointerEvents = 'none';
            particle.style.zIndex = '9999';
            particle.style.boxShadow = `0 0 10px ${particle.style.backgroundColor}`;
            
            document.body.appendChild(particle);
            
            // Animación de caída
            const fallDuration = 3000 + Math.random() * 2000;
            const horizontalMovement = (Math.random() - 0.5) * 200;
            
            particle.animate([
                { 
                    transform: 'translateY(0px) translateX(0px) rotate(0deg)',
                    opacity: 1
                },
                { 
                    transform: `translateY(${window.innerHeight + 100}px) translateX(${horizontalMovement}px) rotate(360deg)`,
                    opacity: 0
                }
            ], {
                duration: fallDuration,
                easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
            });
            
            // Eliminar partícula después de la animación
            setTimeout(() => {
                if (particle.parentNode) {
                    particle.parentNode.removeChild(particle);
                }
            }, fallDuration);
        }, i * 100);
    }
}

function restartGame() {
    currentLevel = 0;
    gameStarted = false;
    
    // Limpiar inputs
    document.querySelectorAll('.answer-input').forEach(input => {
        input.value = '';
    });
    
    // Limpiar feedback
    document.querySelectorAll('.feedback').forEach(feedback => {
        feedback.textContent = '';
        feedback.className = 'feedback';
    });
    
    // Resetear puzzles
    resetRunePuzzle();
    resetObjectivePuzzle();
    resetSkillMatching();
    
    // Volver a la pantalla de inicio
    showScreen('start-screen');
}

function resetRunePuzzle() {
    // Mover todas las runas de vuelta a opciones
    document.querySelectorAll('.rune-slot .rune-item').forEach(rune => {
        document.getElementById('rune-options').appendChild(rune);
    });
    
    // Limpiar slots
    document.querySelectorAll('.rune-slot').forEach(slot => {
        slot.classList.remove('filled');
        while (slot.firstChild && !slot.firstChild.textContent.includes('º')) {
            slot.removeChild(slot.firstChild);
        }
    });
    
    runeOrder = [];
}

// Easter eggs y funciones adicionales
document.addEventListener('keydown', function(e) {
    // Konami Code para modo debug
    const konamiCode = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65];
    
    if (!window.konamiSequence) {
        window.konamiSequence = [];
    }
    
    window.konamiSequence.push(e.keyCode);
    
    if (window.konamiSequence.length > konamiCode.length) {
        window.konamiSequence.shift();
    }
    
    if (JSON.stringify(window.konamiSequence) === JSON.stringify(konamiCode)) {
        console.log('🎮 Modo Debug Activado');
        console.log('Respuestas:', answers);
        console.log('Estado actual:', { currentLevel, gameStarted });
        window.konamiSequence = [];
    }
});

// Guardar progreso en localStorage
function saveProgress() {
    localStorage.setItem('lolGameProgress', JSON.stringify({
        currentLevel: currentLevel,
        gameStarted: gameStarted,
        completedLevels: currentLevel > 0 ? currentLevel - 1 : 0
    }));
}

function loadProgress() {
    const saved = localStorage.getItem('lolGameProgress');
    if (saved) {
        const progress = JSON.parse(saved);
        currentLevel = progress.currentLevel;
        gameStarted = progress.gameStarted;
        
        if (gameStarted && currentLevel > 0) {
            showScreen(`level${currentLevel}`);
        }
    }
}

// Cargar progreso al iniciar
window.addEventListener('load', loadProgress);

// Guardar progreso cuando cambie el nivel
const originalShowScreen = showScreen;
showScreen = function(screenId) {
    originalShowScreen(screenId);
    saveProgress();
};

// Sistema de Música Épica
function initializeMusic() {
    try {
        audioContext = new (window.AudioContext || window.webkitAudioContext)();
        
        // Control de música
        const musicToggle = document.getElementById('music-toggle');
        musicToggle.addEventListener('click', toggleMusic);
        
        // Logo interactivo
        const logo = document.querySelector('.lol-logo');
        logo.addEventListener('click', playLogoSound);
        
        // Iniciar música automáticamente después de la primera interacción
        document.addEventListener('click', startMusicOnFirstClick, { once: true });
        
    } catch (error) {
        console.log('Web Audio API no soportada');
    }
}

function startMusicOnFirstClick() {
    if (audioContext && audioContext.state === 'suspended') {
        audioContext.resume();
    }
    startEpicMusic();
}

function toggleMusic() {
    const toggle = document.getElementById('music-toggle');
    
    if (musicPlaying) {
        stopEpicMusic();
        toggle.textContent = '🔇';
        toggle.classList.add('muted');
        musicPlaying = false;
    } else {
        startEpicMusic();
        toggle.textContent = '🔊';
        toggle.classList.remove('muted');
        musicPlaying = true;
    }
}

function startEpicMusic() {
    if (!audioContext || musicPlaying) return;
    
    try {
        // Limpiar música anterior
        stopEpicMusic();
        
        // Crear música épica con múltiples capas
        createEpicDroneLayer();
        createEpicMelodyLayer();
        createEpicPercussionLayer();
        
        musicPlaying = true;
        
    } catch (error) {
        console.log('Error al iniciar música:', error);
    }
}

function stopEpicMusic() {
    musicNodes.forEach(node => {
        try {
            if (node.stop) node.stop();
            if (node.disconnect) node.disconnect();
        } catch (e) {}
    });
    musicNodes = [];
    musicPlaying = false;
}

function createEpicDroneLayer() {
    // Capa de drones graves épicos
    const frequencies = [55, 73.42, 82.41]; // A1, D2, E2
    
    frequencies.forEach((freq, index) => {
        setTimeout(() => {
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            const filter = audioContext.createBiquadFilter();
            
            oscillator.connect(filter);
            filter.connect(gainNode);
            gainNode.connect(audioContext.destination);
            
            oscillator.frequency.setValueAtTime(freq, audioContext.currentTime);
            oscillator.type = 'sawtooth';
            
            filter.type = 'lowpass';
            filter.frequency.setValueAtTime(800, audioContext.currentTime);
            
            gainNode.gain.setValueAtTime(0, audioContext.currentTime);
            gainNode.gain.linearRampToValueAtTime(0.03, audioContext.currentTime + 2);
            
            // Modulación lenta para crear atmósfera
            const lfo = audioContext.createOscillator();
            const lfoGain = audioContext.createGain();
            
            lfo.connect(lfoGain);
            lfoGain.connect(gainNode.gain);
            
            lfo.frequency.setValueAtTime(0.1, audioContext.currentTime);
            lfo.type = 'sine';
            lfoGain.gain.setValueAtTime(0.01, audioContext.currentTime);
            
            oscillator.start(audioContext.currentTime);
            lfo.start(audioContext.currentTime);
            
            musicNodes.push(oscillator, lfo);
        }, index * 1000);
    });
}

function createEpicMelodyLayer() {
    // Melodía épica tipo "Legends Never Die"
    const melodyNotes = [
        { freq: 220, duration: 1.5 }, // A3
        { freq: 246.94, duration: 1 }, // B3
        { freq: 277.18, duration: 1 }, // C#4
        { freq: 329.63, duration: 2 }, // E4
        { freq: 246.94, duration: 1 }, // B3
        { freq: 220, duration: 2 } // A3
    ];
    
    let noteTime = audioContext.currentTime + 4; // Empezar después de los drones
    
    function playMelodyLoop() {
        melodyNotes.forEach((note, index) => {
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            const filter = audioContext.createBiquadFilter();
            
            oscillator.connect(filter);
            filter.connect(gainNode);
            gainNode.connect(audioContext.destination);
            
            oscillator.frequency.setValueAtTime(note.freq, noteTime);
            oscillator.type = 'triangle';
            
            filter.type = 'lowpass';
            filter.frequency.setValueAtTime(2000, noteTime);
            
            gainNode.gain.setValueAtTime(0, noteTime);
            gainNode.gain.linearRampToValueAtTime(0.08, noteTime + 0.1);
            gainNode.gain.exponentialRampToValueAtTime(0.001, noteTime + note.duration);
            
            oscillator.start(noteTime);
            oscillator.stop(noteTime + note.duration);
            
            musicNodes.push(oscillator);
            noteTime += note.duration;
        });
        
        // Repetir la melodía
        if (musicPlaying) {
            setTimeout(() => {
                if (musicPlaying) {
                    noteTime = audioContext.currentTime + 1;
                    playMelodyLoop();
                }
            }, (noteTime - audioContext.currentTime) * 1000);
        }
    }
    
    playMelodyLoop();
}

function createEpicPercussionLayer() {
    // Ritmo de percusión épico
    function createKick(time) {
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.setValueAtTime(60, time);
        oscillator.frequency.exponentialRampToValueAtTime(0.1, time + 0.5);
        oscillator.type = 'sine';
        
        gainNode.gain.setValueAtTime(0.2, time);
        gainNode.gain.exponentialRampToValueAtTime(0.001, time + 0.5);
        
        oscillator.start(time);
        oscillator.stop(time + 0.5);
        
        musicNodes.push(oscillator);
    }
    
    function createCinematicHit(time) {
        // Ruido blanco para crear impacto cinematográfico
        const bufferSize = audioContext.sampleRate * 0.3;
        const buffer = audioContext.createBuffer(1, bufferSize, audioContext.sampleRate);
        const output = buffer.getChannelData(0);
        
        for (let i = 0; i < bufferSize; i++) {
            output[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / bufferSize, 2);
        }
        
        const noise = audioContext.createBufferSource();
        const gainNode = audioContext.createGain();
        const filter = audioContext.createBiquadFilter();
        
        noise.buffer = buffer;
        noise.connect(filter);
        filter.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        filter.type = 'highpass';
        filter.frequency.setValueAtTime(1000, time);
        
        gainNode.gain.setValueAtTime(0.15, time);
        gainNode.gain.exponentialRampToValueAtTime(0.001, time + 0.3);
        
        noise.start(time);
        
        musicNodes.push(noise);
    }
    
    // Patrón rítmico épico
    function startPercussionLoop() {
        let beatTime = audioContext.currentTime + 8; // Empezar después de la melodía
        
        function percussionLoop() {
            if (!musicPlaying) return;
            
            // Kick cada beat
            createKick(beatTime);
            createKick(beatTime + 2);
            createKick(beatTime + 3.5);
            
            // Hits cinematográficos
            createCinematicHit(beatTime + 1);
            createCinematicHit(beatTime + 3);
            
            beatTime += 4;
            
            setTimeout(() => {
                if (musicPlaying) percussionLoop();
            }, 4000);
        }
        
        percussionLoop();
    }
    
    startPercussionLoop();
}

function playLogoSound() {
    if (!audioContext) return;
    
    try {
        // Sonido mágico del logo
        const frequencies = [523.25, 659.25, 783.99]; // C5, E5, G5 (acorde de Do Mayor)
        
        frequencies.forEach((freq, index) => {
            setTimeout(() => {
                const oscillator = audioContext.createOscillator();
                const gainNode = audioContext.createGain();
                
                oscillator.connect(gainNode);
                gainNode.connect(audioContext.destination);
                
                oscillator.frequency.setValueAtTime(freq, audioContext.currentTime);
                oscillator.type = 'sine';
                
                gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 1);
                
                oscillator.start(audioContext.currentTime);
                oscillator.stop(audioContext.currentTime + 1);
            }, index * 200);
        });
        
        // Efecto visual en el logo
        const logo = document.querySelector('.lol-logo');
        logo.style.transform = 'scale(1.2)';
        logo.style.filter = 'drop-shadow(0 0 30px rgba(200, 155, 60, 1))';
        
        setTimeout(() => {
            logo.style.transform = 'scale(1)';
            logo.style.filter = 'drop-shadow(0 0 15px rgba(200, 155, 60, 0.6))';
        }, 500);
        
    } catch (error) {
        console.log('Error al reproducir sonido del logo:', error);
    }
}

function resetToStart() {
    // Efecto sonoro
    addGameSound('start');
    
    // Resetear estado del juego
    currentLevel = 0;
    gameStarted = false;
    
    // Limpiar inputs
    document.querySelectorAll('.answer-input').forEach(input => {
        input.value = '';
    });
    
    // Limpiar feedback
    document.querySelectorAll('.feedback').forEach(feedback => {
        feedback.textContent = '';
        feedback.className = 'feedback';
    });
    
    // Resetear puzzles
    resetRunePuzzle();
    resetObjectivePuzzle();
    resetSkillMatching();
    
    // Volver a la pantalla de inicio
    showScreen('start-screen');
    
    // Efecto visual del botón
    const resetBtn = document.getElementById('reset-game');
    resetBtn.style.transform = 'scale(0.9)';
    setTimeout(() => {
        resetBtn.style.transform = '';
    }, 150);
}
