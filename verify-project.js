#!/usr/bin/env node

/**
 * VERIFICAÇÃO FINAL - Igreja A Videira
 * 
 * Script para verificar se tudo está correto
 * Uso: node verify-project.js
 */

const fs = require('fs');
const path = require('path');

const projectRoot = __dirname;

// Arquivos que devem existir
const requiredFiles = [
  // Config
  'package.json',
  'tsconfig.json',
  'tailwind.config.js',
  'postcss.config.js',
  'next.config.js',
  '.eslintrc.json',
  '.env.example',
  '.gitignore',
  
  // App
  'app/layout.tsx',
  'app/page.tsx',
  'app/globals.css',
  'next-env.d.ts',
  
  // Components
  'components/Header.tsx',
  'components/Hero.tsx',
  'components/Dashboard.tsx',
  'components/Destaque.tsx',
  'components/Lideranca.tsx',
  'components/Footer.tsx',
  
  // Documentation
  'START_HERE.md',
  'README.md',
  'GUIA_RAPIDO.md',
  'SETUP.md',
  'DEPLOY.md',
  'CHECKLIST.md',
  'RESUMO_EXECUTIVO.md',
  'ESTRUTURA_PROJETO.md',
  'DEPENDENCIAS.md',
  'INDEX_DOCUMENTACAO.md',
  'MANIFESTO.md',
  'SUMARIO_ENTREGA.md',
  
  // Utils
  'scripts/copy-assets.js',
];

console.log('🔍 Verificando projeto Igreja A Videira...\n');

let passed = 0;
let failed = 0;

requiredFiles.forEach(file => {
  const filePath = path.join(projectRoot, file);
  const exists = fs.existsSync(filePath);
  
  if (exists) {
    console.log(`✅ ${file}`);
    passed++;
  } else {
    console.log(`❌ ${file}`);
    failed++;
  }
});

console.log(`\n📊 Resultado: ${passed}/${requiredFiles.length} arquivos encontrados\n`);

if (failed === 0) {
  console.log('🎉 ✨ TUDO OK! Projeto completo e pronto para usar!\n');
  console.log('🚀 Próximos passos:');
  console.log('   1. npm install');
  console.log('   2. Copie imagens para public/');
  console.log('   3. npm run dev');
  console.log('   4. Abra http://localhost:3000\n');
  process.exit(0);
} else {
  console.log(`⚠️  ${failed} arquivo(s) faltando!\n`);
  process.exit(1);
}
