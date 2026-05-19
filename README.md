Docker Survival Game

Juego básico hecho con *Flask + HTML5 Canvas + JavaScript, ejecutado dentro de un contenedor **Docker*. El objetivo es sobrevivir evitando que el enemigo te alcance.

---

# 🚀 Cómo funciona

El jugador se mueve con W A S D mientras un enemigo lo persigue automáticamente.  
Si el enemigo te toca, el juego se reinicia.

---

# 🛠️ Tecnologías

- Python (Flask)
- HTML5 + CSS3
- JavaScript (Canvas)
- Docker
- Docker Compose

---

# 📂 Estructura del proyecto

txt
mi-juego-docker/
├── static/
│   ├── style.css
│   └── game.js
├── templates/
│   └── index.html
├── app.py
├── requirements.txt
├── Dockerfile
├── docker-compose.yml
├── README.md
└── .gitignore


---

# ▶️ Cómo ejecutar

## 1. Construir y levantar el proyecto

bash
docker compose up --build


## 2. Abrir en el navegador


http://localhost:5000


---

# 🎯 Controles

- W → arriba
- A → izquierda
- S → abajo
- D → derecha

---

# 🧠 Lógica del juego

- El jugador se mueve con teclado
- El enemigo persigue al jugador automáticamente
- Si hay colisión, el juego termina y reinicia

---

# 🐳 Docker

El proyecto se ejecuta dentro de un contenedor que:

- Instala dependencias automáticamente
- Ejecuta Flask en el puerto 5000
- Permite correr el juego en cualquier máquina sin configuración extra

---

# ✨ Posibles mejoras

- Sistema de puntos
- Más enemigos
- Niveles de dificultad
- Sonidos
- Menú inicial

---

# 👨‍💻 Notas

Este proyecto es ideal para aprender:

- Docker básico
- Flask
- JavaScript con Canvas
- Estructura de proyectos web
