#!/usr/bin/env node
/**
 * Genera un identificador único del bundle web basado en hashes de contenido.
 * Se ejecuta durante el build para inyectar el identificador en la app.
 */

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const WWW_DIR = path.join(__dirname, '../www');
const OUTPUT_FILE = path.join(WWW_DIR, 'bundle-id.json');

function hashFile(filepath) {
  const content = fs.readFileSync(filepath);
  return crypto.createHash('sha256').update(content).digest('hex').substring(0, 12);
}

function getAllFiles(dir, fileList = []) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const filepath = path.join(dir, file);
    const stat = fs.statSync(filepath);
    if (stat.isDirectory()) {
      getAllFiles(filepath, fileList);
    } else {
      // Excluir el propio bundle-id.json y archivos temporales
      if (!file.startsWith('bundle-id') && !file.endsWith('.map')) {
        fileList.push(filepath);
      }
    }
  }
  return fileList;
}

function main() {
  const files = getAllFiles(WWW_DIR).sort();

  // Calcular hash combinado de todos los archivos relevantes
  const hashes = files.map(f => {
    const relative = path.relative(WWW_DIR, f);
    return `${relative}:${hashFile(f)}`;
  });

  const combinedHash = crypto.createHash('sha256')
    .update(hashes.join('|'))
    .digest('hex')
    .substring(0, 16);

  const bundleId = `auralis-${combinedHash}`;

  const manifest = {
    bundleId,
    generatedAt: new Date().toISOString(),
    version: require('../package.json').version,
    files: hashes
  };

  fs.writeFileSync(OUTPUT_FILE, JSON.stringify(manifest, null, 2));
  console.log(`Bundle ID generado: ${bundleId}`);
  console.log(`Archivos procesados: ${files.length}`);
}

main();