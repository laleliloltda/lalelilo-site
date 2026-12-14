# Site Lalelilo (lalelilo.com.br)

Página do domínio principal da Lalelilo Kids. Mostra a marca e leva os clientes para a Bio
(https://bio.lalelilo.com.br), onde estão as lojas, o WhatsApp, o Grupo VIP, o canal e as vagas.

- Botão principal "Encontre a sua loja": abre a Bio.
- Atalhos: "Trabalhe com a gente" (abre a Bio já nas vagas, `#vagas`) e o canal do YouTube.
- Redes: Instagram, TikTok e YouTube.
- Qualquer outro endereço (por exemplo, links antigos da loja virtual da Tray) mostra a mesma página (regra Rewrite
  `/*` -> `/index.html` no Render).

Os links ficam em `src/data/links.ts`. O visual é o mesmo da Bio (fundo nas 4 cores da marca e logo em órbita).

## Stack
React 19 + Vite 6 + TypeScript + Tailwind 4, lucide-react, Vitest + jsdom, ESLint + Prettier. Site estático, sem
backend e sem banco.

## Comandos
```powershell
npm ci             # instala as dependências
npm run dev        # http://localhost:5181
npm test           # Vitest
npm run lint
npm run build      # tsc -b + vite build -> dist/
npm run preview    # serve dist/ em http://localhost:4181 (rodar o build antes)
npm run publicar   # lint + testes + build e git push da main (o Render publica sozinho)
```

## Publicação
- Render, static site `lalelilo-site` (https://lalelilo-site.onrender.com), mesma conta do Hub e do RH. Publica
  sozinho a cada commit na `main`. Build `npm ci && npm run build`, pasta `dist`, Node pelo `engines` do
  `package.json`. Regra Rewrite `/*` -> `/index.html`.
- Domínios no Render: `lalelilo.com.br` e `www.lalelilo.com.br` (o `www` redireciona para o endereço sem `www`).
  Certificado HTTPS emitido pelo próprio Render. Domínio extra no plano: US$ 0,25 por mês.
- DNS no Registro.br: endereço sem `www` com registro A `216.24.57.1` e `www` em CNAME para
  `lalelilo-site.onrender.com`.
- Até 14/12/2026 o site ficou no GitHub Pages (branch `gh-pages`); o certificado HTTPS do GitHub não saiu em
  `authorization_created` o dia todo, por isso a mudança para o Render.
- Ordem para publicar: commit na `main`, depois `npm run publicar`.
- O git desta máquina não tem identidade: commitar com
  `git -c user.name=laleliloltda -c user.email=laleliloltda@users.noreply.github.com commit -m "..."`.
