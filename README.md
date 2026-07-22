# Funil: Mapa Astrológico Completo

Este repositório é o **clone do front-end de um funil** (capturado como está). Faça as trocas abaixo para torná-lo SEU e publique.

## Como editar (recomendado: Claude Code)
Este repo já traz `CLAUDE.md` e os comandos `/personalizar`, `/rodar` e `/verificar` — o Claude abre sabendo o que é o funil e o que trocar. Um comando:

```bash
git clone <URL-deste-repo>.git funil && cd funil && claude "/personalizar"
```

Na web (`claude.ai/code`), escolha este repositório na lista — lá não dá para pré-selecionar por link.

## Ou importar num builder
- **Bolt:** `https://bolt.new` → ícone do GitHub → importe este repositório (ou abra `https://bolt.new/~/github.com/<owner>/<repo>`).
- **v0:** `https://v0.dev` → Import from GitHub → selecione este repositório.
- **Lovable:** crie um projeto → conecte este repositório no GitHub → seu código aparece pra editar no chat.

## Modo de edição
- **Manter idêntico (recomendado p/ modelar/lançar rápido):** faça só as trocas cirúrgicas abaixo. O visual continua pixel-a-pixel.
- **Reconstruir editável:** se quiser código limpo, remonte preservando copy, fluxo e telas (não fica 1:1 — só use se for editar de verdade).

## Trocas obrigatórias
Cada uma, se ficar a do concorrente, faz ele levar dinheiro, dados ou retenção do MEU tráfego.

### 1. Checkout
- DE: `https://pay.kiwify.com/JzxtJRP?utm_campaign=%5BCP050-BR%5D%5B177%5D%5BREGRA%5D+-+BC+-+1-1-6%7C120249231787170382&utm_source=FBjLj6a5d668dcaf6777ed9c21ef7&src=%5Bbr-quiz-mapa-vsl%5D&sck=FBjLj6a5d668dcaf6777ed9c21ef7hQwK21wXxR%5BCP050-BR%5D%5B177%5D%5BREGRA%5D+-+BC+-+1-1-6%7C120249231787170382hQwK21wXxRBC10+-+20270719%7C120249231787320382hQwK21wXxRbr-283-caixa8%7C120249231787210382hQwK21wXxRFacebook_Mobile_Reels&utm_medium=BC10+-+20270719%7C120249231787320382&utm_content=br-283-caixa8%7C120249231787210382%3A%3AIwdGRjcATKN9dwZG9mAWZkaWQWUK2sTc-Qyg--WUwcShOBP1cBqLAdtmV4dG4DYWVtATAAYWRpZAGrNgoTqw4-c3J0YwZhcHBfaWQKNjYyODU2ODM3OQABHjHHpLYCGrbHLDjmOkrmop6DLwverN8IbiHkKCETextvX8LaaBGYTUbdHAp1_aem_AGQaSgSI2LTmyLPug8h-tw%3A%3A&utm_term=Facebook_Mobile_Reels&subid=FBjLj6a5d668dcaf6777ed9c21ef7&sid2=CP050-BR177REGRA-BC-1-1-6%7C120249231787170382&subid3=BC10-20270719%7C120249231787320382&subid4=br-283-caixa8%7C120249231787210382&subid5=CP050-BR177REGRA-BC-1-1-6%7C120249231787170382&xcod=FBjLj6a5d668dcaf6777ed9c21ef7hQwK21wXxR%5BCP050-BR%5D%5B177%5D%5BREGRA%5D+-+BC+-+1-1-6%7C120249231787170382hQwK21wXxRBC10+-+20270719%7C120249231787320382hQwK21wXxRbr-283-caixa8%7C120249231787210382hQwK21wXxRFacebook_Mobile_Reels&fbclid=IwdGRjcATKN9dwZG9mAWZkaWQWUK2sTc-Qyg--WUwcShOBP1cBqLAdtmV4dG4DYWVtATAAYWRpZAGrNgoTqw4-c3J0YwZhcHBfaWQKNjYyODU2ODM3OQABHjHHpLYCGrbHLDjmOkrmop6DLwverN8IbiHkKCETextvX8LaaBGYTUbdHAp1_aem_AGQaSgSI2LTmyLPug8h-tw&utm_id=120249231787170382`
- PARA (o MEU): `(cole a SUA URL de pagamento)`
- Troque em todos os arquivos, inclusive versões URL-encoded, e qualquer link para o host do checkout dele.

### 2. Tracking
Remover/neutralizar TODO o tracking do concorrente. Hosts a neutralizar:
  - connect.facebook.net
  - googletagmanager.com
  - utmify.com.br / cdn.utmify.com.br
  - analytics.tiktok.com
  - static.hotjar.com
  - clarity.ms

### 3. Player de vídeo (VTurb / ConverteAI)
Este funil não usa player VTurb/ConverteAI — nada a trocar aqui.

### 4. Marca (opcional)
Sem troca de marca.

## ⚠️ Armadilhas (aprendidas quebrando de verdade — não repita)
1. **Não apague `<script>` que contenha `__next_f`, `__NEXT_DATA__`, `webpackChunk` ou `__NUXT__`.** É o DADO do app (o funil inteiro vem embutido aí). Removê-lo abre a página EM BRANCO. Para tracking inline, só mexa em scripts pequenos que iniciam pixel.
2. **O tracker pode ser reinjetado em runtime** pela config que vive nesse payload. Só tirar a tag não basta — **neutralize o host** do tracker (troque por um domínio inválido).
3. **Sirva por HTTP, não `file://`.** É uma SPA — abrir o `index.html` no disco não inicializa o app.
4. **Libere o novo domínio na sua conta VTurb** depois de publicar — os players são travados por domínio.

## Verificar antes de mandar tráfego
Abra a URL publicada, **clique um passo do funil** (deve avançar) e, com o DevTools (Network), confirme que NÃO carrega: o checkout do concorrente, tracker dele, nem a conta VTurb dele (`converteai.net/<conta-dele>`).
