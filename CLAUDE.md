# Mapa Astrológico Completo — funil clonado

Este repositório é a **captura fiel do front-end de um funil de um concorrente**, exportado
pelo Inspiratum Swipe. O objetivo aqui não é reconstruir nada: é fazer as **trocas cirúrgicas**
que tornam este funil MEU e deixá-lo rodando. O visual deve continuar pixel-a-pixel.

Se você abriu esta sessão sem instruções, comece por `/personalizar`.

## Estrutura
| Caminho | O que é |
| --- | --- |
| `index.html` + `js/` `css/` `img/` | o funil espelhado (SPA original, lógica intacta — os passos avançam de verdade). **É isto que vai pro ar.** |
| `source/index.html` | versão limpa e editável (mesma copy e fluxo, código próprio). Só use se o dono pedir para editar de verdade. |
| `_vsl/` | a VSL baixada, como referência. O player do espelho carrega o vídeo online sozinho. |
| `README.md` | o mesmo guia em versão humana (e para builders tipo Bolt/v0). |

## O que precisa ser trocado
1. **Checkout** — DE `https://pay.kiwify.com/JzxtJRP?utm_campaign=%5BCP050-BR%5D%5B177%5D%5BREGRA%5D+-+BC+-+1-1-6%7C120249231787170382&utm_source=FBjLj6a5d668dcaf6777ed9c21ef7&src=%5Bbr-quiz-mapa-vsl%5D&sck=FBjLj6a5d668dcaf6777ed9c21ef7hQwK21wXxR%5BCP050-BR%5D%5B177%5D%5BREGRA%5D+-+BC+-+1-1-6%7C120249231787170382hQwK21wXxRBC10+-+20270719%7C120249231787320382hQwK21wXxRbr-283-caixa8%7C120249231787210382hQwK21wXxRFacebook_Mobile_Reels&utm_medium=BC10+-+20270719%7C120249231787320382&utm_content=br-283-caixa8%7C120249231787210382%3A%3AIwdGRjcATKN9dwZG9mAWZkaWQWUK2sTc-Qyg--WUwcShOBP1cBqLAdtmV4dG4DYWVtATAAYWRpZAGrNgoTqw4-c3J0YwZhcHBfaWQKNjYyODU2ODM3OQABHjHHpLYCGrbHLDjmOkrmop6DLwverN8IbiHkKCETextvX8LaaBGYTUbdHAp1_aem_AGQaSgSI2LTmyLPug8h-tw%3A%3A&utm_term=Facebook_Mobile_Reels&subid=FBjLj6a5d668dcaf6777ed9c21ef7&sid2=CP050-BR177REGRA-BC-1-1-6%7C120249231787170382&subid3=BC10-20270719%7C120249231787320382&subid4=br-283-caixa8%7C120249231787210382&subid5=CP050-BR177REGRA-BC-1-1-6%7C120249231787170382&xcod=FBjLj6a5d668dcaf6777ed9c21ef7hQwK21wXxR%5BCP050-BR%5D%5B177%5D%5BREGRA%5D+-+BC+-+1-1-6%7C120249231787170382hQwK21wXxRBC10+-+20270719%7C120249231787320382hQwK21wXxRbr-283-caixa8%7C120249231787210382hQwK21wXxRFacebook_Mobile_Reels&fbclid=IwdGRjcATKN9dwZG9mAWZkaWQWUK2sTc-Qyg--WUwcShOBP1cBqLAdtmV4dG4DYWVtATAAYWRpZAGrNgoTqw4-c3J0YwZhcHBfaWQKNjYyODU2ODM3OQABHjHHpLYCGrbHLDjmOkrmop6DLwverN8IbiHkKCETextvX8LaaBGYTUbdHAp1_aem_AGQaSgSI2LTmyLPug8h-tw&utm_id=120249231787170382` PARA `(PERGUNTAR ao dono: a URL de pagamento dele)`. Trocar em todos os arquivos, inclusive versões URL-encoded e qualquer link para o host do checkout dele.
2. **Tracking** — remover/neutralizar TODO o tracking do concorrente: `connect.facebook.net`, `googletagmanager.com`, `utmify.com.br`, `analytics.tiktok.com`, `static.hotjar.com`, `clarity.ms`.
3. **Player de vídeo** — este funil não usa VTurb/ConverteAI, nada a trocar.
4. **Marca** — opcional; só troque se o dono pedir.


## Regras desta base (aprendidas quebrando de verdade)
1. **Nunca apague `<script>` que contenha `__next_f`, `__NEXT_DATA__`, `webpackChunk` ou `__NUXT__`.**
   É o DADO do app — o funil inteiro vem embutido aí. Remover abre a página EM BRANCO.
   Para tracking inline, mexa só em scripts pequenos que iniciam pixel.
2. **O tracker pode ser reinjetado em runtime** pela config que vive nesse payload. Tirar a tag
   não basta: **neutralize o host** (troque por um domínio inválido).
3. **Sirva por HTTP, nunca `file://`.** É uma SPA — abrir o `index.html` no disco não boota o app.
   Use `npm start` (porta 4321).
4. **Não "melhore" o funil.** Nada de refatorar, reformatar, trocar libs ou limpar código morto:
   cada mudança fora das trocas acima é risco de quebrar um funil que já converte.
5. Arquivos minificados/gerados são esperados. Edite com busca-e-substituição pontual, não reescreva.

## Antes de dar por pronto
Rode `/verificar`: nenhum request para o checkout, o tracker ou a conta VTurb
(`converteai.net/<conta-dele>`) do concorrente pode sobrar.
