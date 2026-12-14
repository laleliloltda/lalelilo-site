// Publica o site: confere (lint + testes + build) e envia a main ao GitHub. O Render (static site "lalelilo-site")
// compila e publica sozinho a cada commit na main, em 1–2 minutos.
// Uso: npm run publicar   (só da main, sem mudanças pendentes)
// Configuração no painel do Render: build `npm ci && npm run build`, pasta `dist`, regra Rewrite `/*` -> `/index.html`
// (endereços antigos da loja virtual da Tray caem na página, não num erro).
import { execSync } from 'node:child_process'

const rodar = (cmd) => execSync(cmd, { stdio: 'inherit' })
const saida = (cmd) => execSync(cmd, { encoding: 'utf8' }).trim()

if (saida('git rev-parse --abbrev-ref HEAD') !== 'main') throw new Error('Publicar só da branch main.')
if (saida('git status --porcelain')) throw new Error('Há mudanças sem commit: faça o commit antes de publicar.')

rodar('npm run lint')
rodar('npm test')
rodar('npm run build')
rodar('git push origin main')
console.log(
  '\nEnviado. O Render publica em 1–2 minutos: https://lalelilo.com.br (andamento: dashboard.render.com, serviço lalelilo-site)',
)
