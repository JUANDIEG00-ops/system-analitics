import chalk from 'chalk';

export function iniciarCLI() {
  console.log(chalk.magenta('\n\n========================================'));
  console.log(chalk.magenta('🤖 Herramienta CLI Interactiva (Práctica 2)'));
  console.log(chalk.magenta('Comandos disponibles: hola, tiempo, salir'));
  console.log(chalk.magenta('========================================'));
  
  process.stdout.write(chalk.cyan('Ingresa un nuevo comando: '));

  process.stdin.setEncoding('utf-8');
  process.stdin.on('data', (data) => {
    const input = data.trim().toLowerCase();

    switch (input) {
      case 'hola':
        console.log(chalk.green('¡Hola! ¿Cómo estás?'));
        break;
      case 'tiempo':
        console.log(chalk.yellow(`Tiempo activo: ${process.uptime().toFixed(2)} segundos`));
        break;
      case 'salir':
        console.log(chalk.red('Saliendo del sistema analítico...'));
        process.exit(0);
        break;
      default:
        console.log(chalk.red(`Comando '${input}' no reconocido`));
    }

    process.stdout.write(chalk.cyan('Ingresa un nuevo comando: '));
  });
}