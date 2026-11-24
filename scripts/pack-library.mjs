import { mkdirSync, copyFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { resolve } from 'node:path';

// npm proporciona la ruta de su CLI cuando se ejecuta npm run pack:lib.
const npmCli = process.env.npm_execpath;
if (!npmCli) throw new Error('Ejecuta este archivo mediante npm run pack:lib.');
const root = process.cwd();
const output = execFileSync(process.execPath, [npmCli, 'pack', '--json'], {
  cwd: resolve(root, 'dist/halloween-ui'), encoding: 'utf8'
});
const [result] = JSON.parse(output);
mkdirSync(resolve(root, 'paquete'), { recursive: true });
copyFileSync(resolve(root, 'dist/halloween-ui', result.filename), resolve(root, 'paquete', result.filename));
console.log('Paquete creado: paquete/' + result.filename);
console.log('Archivos incluidos: ' + result.entryCount);
console.log('Tamaño comprimido: ' + result.size + ' bytes');
