<?php
session_start();
include('conexion.php');
$conexionDB = conectar();
?>
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="css/hdb_estilos.css">
    <title>QuizMaster</title>
</head>
<body>
    <header class="hdb_header">
        <img src="hdb_logo.png" alt="Logo de QuizMaster">
        <h1>QuizMaster</h1>
    </header>


    <main>
    <section id="inicio" class="hdb_seccion">
        <div class="hdb_card">
            <h2>Bienvenido a QuizMaster</h2>
            <p>Elige categoría y dificultad, luego presiona <strong>Iniciar</strong>.</p>

            <div class="hdb_controles">
                <label>Categoría
                    <select id="categoriaSelect">
                        <option value="todas">Todas</option>
                        <option value="ciencia">Ciencia</option>
                        <option value="historia">Historia</option>
                        <option value="deportes">Deportes</option>
                    </select>
                </label>

                <label>Dificultad
                    <select id="dificultadSelect">
                        <option value="todas">Todas</option>
                        <option value="facil">Fácil</option>
                        <option value="media">Media</option>
                        <option value="dificil">Difícil</option>
                    </select>
                </label>
            </div>

            <button id="startBtn" class="hdb_btn">Iniciar</button>
        </div>
    </section>

    <!-- Sección Juego -->
    <section id="juego" class="hdb_seccion hdb_oculto">
        <div class="hdb_game_header">
            <div class="hdb_timer" id="timer">--</div>
            <div class="hdb_score">Puntaje: <span id="score">0</span></div>
        </div>

        <div class="hdb_question_card hdb_card">
            <div id="preguntaTexto" class="hdb_pregunta">Pregunta</div>
            <div id="opciones" class="hdb_opciones"></div>
            <div class="hdb_game_actions">
                <button id="nextBtn" class="hdb_btn hdb_oculto">Siguiente</button>
            </div>
        </div>
    </section>

    <!-- Sección Resultados -->
    <section id="resultados" class="hdb_seccion hdb_oculto">
        <div class="hdb_card">
            <h2>Resultados</h2>
            <p>Tu puntaje: <strong id="finalScore">0</strong></p>

            <form id="saveForm">
                <label>Nombre: <input type="text" id="playerName" maxlength="30" required></label>
                <button type="submit" class="hdb_btn">Guardar Puntaje</button>
            </form>

            <h3>Mejores Puntajes</h3>
            <div id="leaderboard">Cargando tabla...</div>

            <button id="playAgain" class="hdb_boton">Jugar de Nuevo</button>
        </div>
    </section>
    </main>

    <script src="js/HDB_game.js" defer></script>
</body>
</html>