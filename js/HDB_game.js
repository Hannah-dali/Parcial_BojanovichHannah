s
document.addEventListener('DOMContentLoaded', function () {
    // Referencias a elementos del DOM
    const startBtn = document.getElementById('startBtn');
    const inicioSec = document.getElementById('inicio');
    const juegoSec = document.getElementById('juego');
    const resultadosSec = document.getElementById('resultados');
    const preguntaTexto = document.getElementById('preguntaTexto');
    const opcionesDiv = document.getElementById('opciones');
    const timerEl = document.getElementById('timer');
    const scoreEl = document.getElementById('score');
    const finalScoreEl = document.getElementById('finalScore');
    const nextBtn = document.getElementById('nextBtn');
    const saveForm = document.getElementById('saveForm');
    const playerName = document.getElementById('playerName');
    const leaderboard = document.getElementById('leaderboard');
    const playAgain = document.getElementById('playAgain');
    const categoriaSelect = document.getElementById('categoriaSelect');
    const dificultadSelect = document.getElementById('dificultadSelect');

    // Base de preguntas (mínimo 15)
    const PREGUNTAS = [
        {q: '¿Cuál es la capital de Francia?', choices: ['París', 'Lyon', 'Marsella', 'Burdeos'], a: 0, category: 'historia', difficulty: 'facil'},
        {q: '¿Cuál es la fórmula química del agua?', choices: ['H2O', 'CO2', 'O2', 'NaCl'], a: 0, category: 'ciencia', difficulty: 'facil'},
        {q: '¿Qué planeta es más cercano al Sol?', choices: ['Mercurio', 'Venus', 'Tierra', 'Marte'], a: 0, category: 'ciencia', difficulty: 'facil'},
        {q: '¿Cuántos jugadores tiene un equipo de fútbol en el campo?', choices: ['11', '10', '9', '12'], a: 0, category: 'deportes', difficulty: 'facil'},
        {q: '¿Quién pintó la Mona Lisa?', choices: ['Leonardo da Vinci', 'Pablo Picasso', 'Vincent van Gogh', 'Rembrandt'], a: 0, category: 'historia', difficulty: 'facil'},
        {q: '¿A qué velocidad viaja la luz en el vacío (aprox.)?', choices: ['300,000 km/s', '150,000 km/s', '3,000 km/s', '30,000 km/s'], a: 0, category: 'ciencia', difficulty: 'dificil'},
        {q: '¿En qué deporte se usa el término "smash"?', choices: ['Tenis', 'Fútbol', 'Baloncesto', 'Atletismo'], a: 0, category: 'deportes', difficulty: 'facil'},
        {q: '¿Qué civilización construyó Machu Picchu?', choices: ['Inca', 'Maya', 'Azteca', 'Olmeca'], a: 0, category: 'historia', difficulty: 'media'},
        {q: '¿Quién desarrolló la teoría de la relatividad?', choices: ['Albert Einstein', 'Isaac Newton', 'Galileo Galilei', 'Nikola Tesla'], a: 0, category: 'ciencia', difficulty: 'media'},
        {q: '¿Cuál es el idioma más hablado en el mundo?', choices: ['Chino mandarín', 'Inglés', 'Español', 'Hindi'], a: 0, category: 'historia', difficulty: 'media'},
        {q: '¿En qué año terminó la Segunda Guerra Mundial?', choices: ['1945', '1939', '1918', '1950'], a: 0, category: 'historia', difficulty: 'facil'},
        {q: '¿Qué elemento químico tiene el símbolo Fe?', choices: ['Hierro', 'Flúor', 'Fósforo', 'Francio'], a: 0, category: 'ciencia', difficulty: 'facil'},
        {q: '¿Cuál es el deporte más popular del mundo?', choices: ['Fútbol', 'Baloncesto', 'Cricket', 'Tenis'], a: 0, category: 'deportes', difficulty: 'media'},
        {q: '¿Cuál es el océano más grande del planeta?', choices: ['Pacífico', 'Atlántico', 'Índico', 'Ártico'], a: 0, category: 'ciencia', difficulty: 'media'},
        {q: '¿Qué país ganó la Copa Mundial FIFA 2018?', choices: ['Francia', 'Croacia', 'Alemania', 'Brasil'], a: 0, category: 'deportes', difficulty: 'media'},
        {q: '¿Quién descubrió la penicilina?', choices: ['Alexander Fleming', 'Louis Pasteur', 'Marie Curie', 'Robert Koch'], a: 0, category: 'ciencia', difficulty: 'media'},
        {q: '¿Cuál es el río más largo del mundo?', choices: ['Amazonas', 'Nilo', 'Yangtsé', 'Misisipi'], a: 0, category: 'ciencia', difficulty: 'media'},
        {q: '¿En qué año llegó el hombre a la Luna?', choices: ['1969', '1959', '1979', '1989'], a: 0, category: 'historia', difficulty: 'media'}
    ];

    // Variables de estado del juego
    let preguntasJuego = [];
    let currentIndex = 0;
    let score = 0;
    let timer = null;
    let tiempoRestante = 0;
    const TIEMPO_POR_PREGUNTA = 20; 

  
    function shuffle(arr) {
        for (let i = arr.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [arr[i], arr[j]] = [arr[j], arr[i]];
        }
    }

    function filtrarPreguntas() {
        const cat = categoriaSelect.value;
        const dif = dificultadSelect.value;
        let pool = PREGUNTAS.slice();
        
        if (cat !== 'todas') {
            pool = pool.filter(p => p.category === cat);
        }
        if (dif !== 'todas') {
            pool = pool.filter(p => p.difficulty === dif);
        }
        
        shuffle(pool);
        return pool.slice(0, 15);
    }

    function empezarJuego() {
        preguntasJuego = filtrarPreguntas();
        
        if (preguntasJuego.length === 0) {
            alert('No hay preguntas disponibles para la selección elegida. Intenta con otra combinación.');
            return;
        }
        
        currentIndex = 0;
        score = 0;
        scoreEl.textContent = score;
        
        inicioSec.classList.add('hdb_oculto');
        resultadosSec.classList.add('hdb_oculto');
        juegoSec.classList.remove('hdb_oculto');
        
        cargarPregunta();
    }

    function cargarPregunta() {
        clearInterval(timer);
        
        const item = preguntasJuego[currentIndex];
        preguntaTexto.textContent = `(${currentIndex + 1}/${preguntasJuego.length}) ${item.q}`;
        
        // Crear opciones
        opcionesDiv.innerHTML = '';
        item.choices.forEach((c, idx) => {
            const divOpcion = document.createElement('div');
            divOpcion.className = 'hdb_opcion';
            divOpcion.textContent = c;
            divOpcion.dataset.index = idx;
            divOpcion.addEventListener('click', () => seleccionar(idx, divOpcion, item));
            opcionesDiv.appendChild(divOpcion);
        });
        
        // Iniciar temporizador
        tiempoRestante = TIEMPO_POR_PREGUNTA;
        timerEl.textContent = `${tiempoRestante}s`;
        
        timer = setInterval(() => {
            tiempoRestante--;
            timerEl.textContent = `${tiempoRestante}s`;
            
            if (tiempoRestante <= 0) {
                clearInterval(timer);
                marcarTiempoAgotado(item);
            }
        }, 1000);
        
        nextBtn.classList.add('hdb_oculto');
    }

    function puntosPorDificultad(dif) {
        if (dif === 'facil') return 10;
        if (dif === 'media') return 20;
        return 30; // dificil
    }

    function seleccionar(indice, elemento, item) {
        // Prevenir múltiples clics
        if (elemento.classList.contains('disabled')) return;
        
        clearInterval(timer);
        
        const correcto = indice === item.a;
        
        // Marcar todas las opciones como deshabilitadas y mostrar la correcta
        Array.from(opcionesDiv.children).forEach(ch => {
            ch.classList.add('disabled');
            if (Number(ch.dataset.index) === item.a) {
                ch.classList.add('hdb_correct');
            }
        });
        
        // Si es correcta, sumar puntos
        if (correcto) {
            elemento.classList.add('hdb_correct');
            const base = puntosPorDificultad(item.difficulty);
            const bonus = Math.max(0, tiempoRestante);
            score += base + bonus;
            scoreEl.textContent = score;
        } else {
            elemento.classList.add('hdb_wrong');
        }
        
        nextBtn.classList.remove('hdb_oculto');
    }

    function marcarTiempoAgotado(item) {
        // Mostrar respuesta correcta cuando se acaba el tiempo
        Array.from(opcionesDiv.children).forEach(ch => {
            ch.classList.add('disabled');
            if (Number(ch.dataset.index) === item.a) {
                ch.classList.add('hdb_correct');
            }
        });
        nextBtn.classList.remove('hdb_oculto');
    }

    function siguiente() {
        currentIndex++;
        if (currentIndex >= preguntasJuego.length) {
            terminarJuego();
        } else {
            cargarPregunta();
        }
    }

    function terminarJuego() {
        clearInterval(timer);
        juegoSec.classList.add('hdb_oculto');
        resultadosSec.classList.remove('hdb_oculto');
        finalScoreEl.textContent = score;
        fetchLeaderboard();
    }

    async function fetchLeaderboard() {
        leaderboard.textContent = 'Cargando tabla...';
        try {
            const res = await fetch('HDB_puntajes_get.php');
            const data = await res.json();
            renderLeaderboard(data);
        } catch (e) {
            leaderboard.textContent = 'Error al cargar la tabla de puntajes.';
            console.error('Error al obtener leaderboard:', e);
        }
    }

    function renderLeaderboard(rows) {
        if (!Array.isArray(rows) || rows.length === 0) {
            leaderboard.innerHTML = '<p>No hay puntajes guardados aún.</p>';
            return;
        }
        
        const table = document.createElement('table');
        const thead = document.createElement('thead');
        thead.innerHTML = '<tr><th>Pos</th><th>Nombre</th><th>Puntaje</th><th>Categoría</th><th>Dificultad</th><th>Fecha</th></tr>';
        table.appendChild(thead);
        
        const tbody = document.createElement('tbody');
        rows.forEach((r, i) => {
            const tr = document.createElement('tr');
            tr.innerHTML = `<td>${i + 1}</td><td>${escapeHtml(r.name)}</td><td>${r.score}</td><td>${r.category || ''}</td><td>${r.difficulty || ''}</td><td>${r.created_at || ''}</td>`;
            tbody.appendChild(tr);
        });
        table.appendChild(tbody);
        
        leaderboard.innerHTML = '';
        leaderboard.appendChild(table);
    }

    function escapeHtml(text) {
        const map = {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;'
        };
        return String(text).replace(/[&<>"']/g, m => map[m]);
    }

    // Guardar puntaje
    saveForm.addEventListener('submit', async function (e) {
        e.preventDefault();
        
        const name = playerName.value.trim() || 'Anónimo';
        const payload = {
            name: name,
            score: score,
            category: categoriaSelect.value,
            difficulty: dificultadSelect.value
        };
        
        try {
            const res = await fetch('HDB_puntajes_save.php', {
                method: 'POST',
                headers: {'Content-Type': 'application/json'},
                body: JSON.stringify(payload)
            });
            
            const data = await res.json();
            
            if (data.success) {
                alert('¡Puntaje guardado exitosamente!');
                playerName.value = '';
                fetchLeaderboard();
            } else {
                alert('No se pudo guardar el puntaje: ' + (data.error || 'Error desconocido'));
            }
        } catch (err) {
            alert('Error al guardar el puntaje. Verifica tu conexión.');
            console.error('Error al guardar:', err);
        }
    });

    // Event listeners
    startBtn.addEventListener('click', empezarJuego);
    nextBtn.addEventListener('click', siguiente);
    playAgain.addEventListener('click', function () {
        inicioSec.classList.remove('hdb_oculto');
        resultadosSec.classList.add('hdb_oculto');
    });

    // Cargar leaderboard inicial
    fetchLeaderboard();
});
