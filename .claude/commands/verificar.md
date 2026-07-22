---
description: Confirma que nada do concorrente sobrou antes de mandar tráfego
---

Varra o repositório inteiro (`rg`, incluindo minificados e strings URL-encoded) e confirme
que NÃO sobrou nada do concorrente:

- checkout: `https://pay.kiwify.com/JzxtJRP?utm_campaign=%5BCP050-BR%5D%5B177%5D%5BREGRA%5D+-+BC+-+1-1-6%7C120249231787170382&utm_source=FBjLj6a5d668dcaf6777ed9c21ef7&src=%5Bbr-quiz-mapa-vsl%5D&sck=FBjLj6a5d668dcaf6777ed9c21ef7hQwK21wXxR%5BCP050-BR%5D%5B177%5D%5BREGRA%5D+-+BC+-+1-1-6%7C120249231787170382hQwK21wXxRBC10+-+20270719%7C120249231787320382hQwK21wXxRbr-283-caixa8%7C120249231787210382hQwK21wXxRFacebook_Mobile_Reels&utm_medium=BC10+-+20270719%7C120249231787320382&utm_content=br-283-caixa8%7C120249231787210382%3A%3AIwdGRjcATKN9dwZG9mAWZkaWQWUK2sTc-Qyg--WUwcShOBP1cBqLAdtmV4dG4DYWVtATAAYWRpZAGrNgoTqw4-c3J0YwZhcHBfaWQKNjYyODU2ODM3OQABHjHHpLYCGrbHLDjmOkrmop6DLwverN8IbiHkKCETextvX8LaaBGYTUbdHAp1_aem_AGQaSgSI2LTmyLPug8h-tw%3A%3A&utm_term=Facebook_Mobile_Reels&subid=FBjLj6a5d668dcaf6777ed9c21ef7&sid2=CP050-BR177REGRA-BC-1-1-6%7C120249231787170382&subid3=BC10-20270719%7C120249231787320382&subid4=br-283-caixa8%7C120249231787210382&subid5=CP050-BR177REGRA-BC-1-1-6%7C120249231787170382&xcod=FBjLj6a5d668dcaf6777ed9c21ef7hQwK21wXxR%5BCP050-BR%5D%5B177%5D%5BREGRA%5D+-+BC+-+1-1-6%7C120249231787170382hQwK21wXxRBC10+-+20270719%7C120249231787320382hQwK21wXxRbr-283-caixa8%7C120249231787210382hQwK21wXxRFacebook_Mobile_Reels&fbclid=IwdGRjcATKN9dwZG9mAWZkaWQWUK2sTc-Qyg--WUwcShOBP1cBqLAdtmV4dG4DYWVtATAAYWRpZAGrNgoTqw4-c3J0YwZhcHBfaWQKNjYyODU2ODM3OQABHjHHpLYCGrbHLDjmOkrmop6DLwverN8IbiHkKCETextvX8LaaBGYTUbdHAp1_aem_AGQaSgSI2LTmyLPug8h-tw&utm_id=120249231787170382`
- trackers: `connect.facebook.net`, `googletagmanager.com`, `utmify`, `analytics.tiktok.com`, `hotjar`, `clarity.ms`
- player: `a conta converteai.net dele`

Depois rode `/rodar` e confirme pela aba Network que nenhum desses hosts é chamado em runtime
(lembre: o tracker pode ser reinjetado pela config do app, então a busca estática não basta).

Entregue um checklist com ✅/❌ item a item. Se algo ficou ❌, corrija e verifique de novo.
