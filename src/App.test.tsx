import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'

import App from './App'

afterEach(cleanup)

describe('página do domínio principal', () => {
  it('leva à Bio pelo botão principal', () => {
    render(<App />)
    const botao = screen.getByRole('link', { name: /Encontre a sua loja/ })
    expect(botao).toHaveAttribute('href', 'https://bio.lalelilo.com.br/')
  })

  it('tem as vagas na Bio e as redes', () => {
    render(<App />)
    expect(screen.getByRole('link', { name: /Trabalhe com a gente/ })).toHaveAttribute(
      'href',
      'https://bio.lalelilo.com.br/#vagas',
    )
    for (const rede of ['Instagram', 'TikTok', 'YouTube'])
      expect(screen.getByRole('link', { name: rede })).toHaveAttribute('target', '_blank')
  })
})
