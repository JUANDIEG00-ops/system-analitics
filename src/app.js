// src/app.js
import { iniciarRegistro } from './logger.js';
import { mostrarMonitor } from './monitor.js';
import { iniciarCLI } from './cli.js';

// 1. Mostrar el inicio del sistema y la información de registro
iniciarRegistro();

// 2. Mostrar la información básica del sistema
mostrarMonitor();

// 3. Iniciar la herramienta CLI interactiva
iniciarCLI();