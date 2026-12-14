# Site Lalelilo (lalelilo.com.br)

Página do domínio principal da Lalelilo Kids. Mostra a marca e leva os clientes para a Bio
(https://bio.lalelilo.com.br), onde estão as lojas, o WhatsApp, o Grupo VIP, o canal e as vagas.

- Botão principal "Encontre a sua loja": abre a Bio.
- Atalhos: "Trabalhe com a gente" (abre a Bio já nas vagas, `#vagas`) e o canal do YouTube.
- Redes: Instagram, TikTok e YouTube.
- Qualquer outro endereço (por exemplo, links antigos da loja virtual da Tray) mostra a mesma página (`404.html` é
  cópia da `index.html`, gerada no `npm run publicar`).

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
npm run publicar   # lint + testes + build e envia dist/ para a branch gh-pages
```

## Publicação
- GitHub Pages do repositório `laleliloltda/lalelilo-site`, servindo a branch `gh-pages` (raiz), com HTTPS.
- Domínio no arquivo `public/CNAME` (`lalelilo.com.br`). O `www` redireciona para o endereço sem `www`.
- DNS no Registro.br: endereço sem `www` com os 4 registros A do GitHub Pages (`185.199.108.153`, `185.199.109.153`,
  `185.199.110.153`, `185.199.111.153`) e `www` em CNAME para `laleliloltda.github.io`.
- Ordem para publicar: commit na `main`, `npm run publicar`, `git push origin main`.
- O git desta máquina não tem identidade: commitar com
  `git -c user.name=laleliloltda -c user.email=laleliloltda@users.noreply.github.com commit -m "..."`.
