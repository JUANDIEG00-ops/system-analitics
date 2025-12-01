import os from 'os';
import chalk from 'chalk';

export function mostrarMonitor() {
  console.log(chalk.yellow('\n========================================'));
  console.log(chalk.yellow('🖥️  Monitor de Sistema (Información Fija)'));
  console.log(chalk.yellow('========================================'));
  
  // Información del sistema en Cian
  console.log(chalk.cyan(`Sistema: ${os.platform()} (${os.arch()})`));
  console.log(chalk.cyan(`CPU: ${os.cpus()[0].model}`));
  console.log(chalk.cyan(`Cores: ${os.cpus().length}`));
  
  // Memoria y Uptime en Verde
  console.log(chalk.green(`Memoria Libre: ${(os.freemem() / (1024 * 1024)).toFixed(2)} MB`));
  console.log(chalk.green(`Uptime: ${(os.uptime() / 60).toFixed(2)} segundo`));
  
  console.log(chalk.yellow('========================================'));
}