#!/usr/bin/env node

/**
 * Script para copiar imagens da pasta assets/imagens para public
 * 
 * Uso:
 * node scripts/copy-assets.js
 */

const fs = require('fs');
const path = require('path');

const sourceDir = path.join(__dirname, '../assets/imagens');
const targetDir = path.join(__dirname, '../public');

console.log('📦 Copiando imagens...\n');

if (!fs.existsSync(sourceDir)) {
  console.error('❌ Pasta de origem não encontrada:', sourceDir);
  process.exit(1);
}

if (!fs.existsSync(targetDir)) {
  console.log('📁 Criando pasta public...');
  fs.mkdirSync(targetDir, { recursive: true });
}

const files = fs.readdirSync(sourceDir);
let copiedCount = 0;

files.forEach((file) => {
  const sourcePath = path.join(sourceDir, file);
  const targetPath = path.join(targetDir, file);

  // Apenas copiar imagens
  if (!/\.(png|jpg|jpeg|gif|svg|webp|ico)$/i.test(file)) {
    console.log(`⏭️  Pulando: ${file} (não é imagem)`);
    return;
  }

  try {
    fs.copyFileSync(sourcePath, targetPath);
    console.log(`✅ Copiado: ${file}`);
    copiedCount++;
  } catch (error) {
    console.error(`❌ Erro ao copiar ${file}:`, error.message);
  }
});

console.log(`\n✨ Pronto! ${copiedCount} imagem(ns) copiada(s) com sucesso!\n`);
