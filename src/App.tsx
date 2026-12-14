/** Página do domínio principal (lalelilo.com.br): a marca e o caminho para a Bio, onde estão as lojas, o WhatsApp,
 *  o Grupo VIP, o canal e as vagas. Coluna única centralizada, pensada primeiro para o celular. */
import { ArrowRight, ArrowUpRight, Briefcase, Store } from 'lucide-react'

import { Brilho, Instagram, TikTok, YouTube } from '@/components/icones'
import { OrbitaLogo } from '@/components/OrbitaLogo'
import { LINKS } from '@/data/links'

const REDES = [
  { nome: 'Instagram', url: LINKS.instagram, Icone: Instagram, cor: 'text-[#D6336C]' },
  { nome: 'TikTok', url: LINKS.tiktok, Icone: TikTok, cor: 'text-[#111]' },
  { nome: 'YouTube', url: LINKS.youtube, Icone: YouTube, cor: 'text-[#FF0000]' },
]

export default function App() {
  return (
    <>
      {/* fundo animado nas 4 cores da marca (o mesmo da Bio) */}
      <div className="bg" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
        <i />
      </div>
      <main className="mx-auto flex min-h-dvh max-w-[500px] flex-col justify-center pt-[max(28px,env(safe-area-inset-top))] pr-[max(16px,env(safe-area-inset-right))] pb-[max(28px,env(safe-area-inset-bottom))] pl-[max(16px,env(safe-area-inset-left))] max-[360px]:pr-[max(12px,env(safe-area-inset-right))] max-[360px]:pl-[max(12px,env(safe-area-inset-left))]">
        <header className="text-center">
          <OrbitaLogo />
          <h1 className="reveal mx-auto max-w-[360px] font-display text-[25px] leading-[1.2] font-extrabold tracking-[-.015em] [animation-delay:.05s] max-[360px]:text-[22px] md:max-w-[420px] md:text-[30px]">
            A rede de moda infantil que{' '}
            <em className="tagline-em">
              mais cresce
              <Brilho className="absolute -top-2 -right-[9px] size-3.5 text-pink-d [animation:twinkle_2.4s_ease-in-out_infinite_.8s]" />
            </em>{' '}
            no Brasil
          </h1>
          <p className="reveal mt-3 text-[15px] font-semibold [animation-delay:.1s]">
            Lojas em Pernambuco, Paraíba e Alagoas
          </p>
        </header>

        <a
          href={LINKS.bio}
          className="cta reveal group mt-7 flex items-center gap-3.5 rounded-card bg-card p-4 pr-3.5 no-underline shadow-card [animation-delay:.18s] max-[360px]:gap-3 max-[360px]:p-3.5"
        >
          <span className="cta-icone grid size-[52px] shrink-0 place-items-center rounded-[18px] text-white max-[360px]:size-12">
            <Store aria-hidden="true" className="size-6" />
          </span>
          <span className="min-w-0 flex-1 text-left">
            <b className="block font-display text-[19px] leading-tight font-extrabold tracking-[-.01em] max-[360px]:text-[17px]">
              Encontre a sua loja
            </b>
            <small className="mt-0.5 block text-[13.5px] leading-snug font-semibold text-muted">
              Endereço, WhatsApp e Grupo VIP de cada loja
            </small>
          </span>
          <span className="grid size-10 shrink-0 place-items-center rounded-full bg-ink text-white transition-transform duration-300 group-hover:translate-x-1">
            <ArrowRight aria-hidden="true" className="size-[18px]" />
          </span>
        </a>

        <div className="reveal mt-2.5 grid grid-cols-2 gap-2.5 [animation-delay:.26s]">
          <a
            href={LINKS.vagas}
            className="atalho atalho-escuro flex min-w-0 flex-col gap-2.5 rounded-[20px] p-3.5 text-white no-underline"
          >
            <span className="flex items-center justify-between">
              <span className="grid size-9 place-items-center rounded-xl bg-white/12 text-[#ffb1cf]">
                <Briefcase aria-hidden="true" className="size-[18px]" />
              </span>
              <ArrowUpRight aria-hidden="true" className="size-4 text-white/55" />
            </span>
            <span>
              <b className="block text-[14.5px] leading-tight font-extrabold">Trabalhe com a gente</b>
              <small className="mt-0.5 block text-xs font-semibold text-white/90">Vagas abertas</small>
            </span>
          </a>
          <a
            href={LINKS.youtube}
            target="_blank"
            rel="noopener"
            className="atalho flex min-w-0 flex-col gap-2.5 rounded-[20px] bg-card p-3.5 no-underline shadow-card"
          >
            <span className="flex items-center justify-between">
              <span className="grid size-9 place-items-center rounded-xl bg-[#FF0000] text-white">
                <YouTube className="size-[18px]" />
              </span>
              <ArrowUpRight aria-hidden="true" className="size-4 text-muted" />
            </span>
            <span>
              <b className="block text-[14.5px] leading-tight font-extrabold">Aventuras Bíblicas</b>
              <small className="mt-0.5 block text-xs font-semibold text-muted">Nosso canal no YouTube</small>
            </span>
          </a>
        </div>

        <nav className="reveal mt-6 flex justify-center gap-2.5 [animation-delay:.34s]" aria-label="Redes sociais">
          {REDES.map(({ nome, url, Icone, cor }) => (
            <a
              key={nome}
              href={url}
              target="_blank"
              rel="noopener"
              aria-label={nome}
              className={`grid size-11 place-items-center rounded-full bg-card shadow-card transition-transform duration-200 hover:-translate-y-0.5 ${cor}`}
            >
              <Icone className="size-[19px]" />
            </a>
          ))}
        </nav>

        <footer className="reveal mt-7 text-center text-[12.5px] font-bold [animation-delay:.4s]">
          <a
            href={LINKS.bio}
            className="text-ink underline decoration-ink/35 underline-offset-[3px] hover:decoration-ink"
          >
            bio.lalelilo.com.br
          </a>
          <p className="mt-2 font-semibold">
            © {new Date().getFullYear()} Lalelilo Kids. Todos os direitos reservados.
          </p>
        </footer>
      </main>
    </>
  )
}
