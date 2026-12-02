# Bistrô Ipê da Mata

Landing page e cardápio digital (QR code / NFC) do Bistrô Ipê da Mata, Antares, Maceió/AL.

**Stack:** Next.js 16 (App Router), TypeScript estrito, Tailwind CSS v4, Lenis, Framer Motion.

## Rodar localmente

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build de produção
npm run typecheck
```

## Rotas

| Rota | O que é |
|---|---|
| `/` | Landing page imersiva (hero, conceito, cardápio em destaque, ambiente, eventos, promoções, localização) |
| `/cardapio` | Cardápio digital mobile-first, feito para QR code/NFC. Aceita `?mesa=12` para mostrar "Mesa 12" |

## Estrutura

- `src/data/site.ts`: contatos, horários, promoções, eventos e textos (fonte única de verdade).
- `src/data/menu.ts`: cardápio com preços, capturado do Goomer em 02/12/2026.
- `src/app/(site)`: landing (com rolagem inercial, cursor customizado e grain).
- `src/app/cardapio`: cardápio digital, sem nada do site para ficar leve.
- `src/components`: seções e primitivas de movimento (Magnetic, Tilt, Reveal, FillText, Tape).

## Pendências (marcadas no código com `CONFIRMAR`)

- Logo oficial: hoje há uma marca tipográfica provisória (`Wordmark`).
- Fotos de jardim e bambu: ainda há placeholders etiquetados "Foto real · substituir".
- Link direto da 99Food (hoje aponta para o Linktree oficial).
- Segunda-feira: fechado? Dias e horários dos Executivos. Datas e capacidade de eventos.
- Direitos de uso das fotos em `public/images` (vieram do Instagram oficial do restaurante).

Horários, preços e disponibilidade podem mudar e devem ser confirmados com o restaurante.
