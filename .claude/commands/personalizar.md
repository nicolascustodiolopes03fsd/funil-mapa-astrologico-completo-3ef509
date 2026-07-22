---
description: Faz as trocas que tornam este funil clonado meu (checkout, tracking, player, marca)
---

Leia o `CLAUDE.md` deste repositório: ele lista as trocas pendentes desta oferta,
com os valores de origem e destino.

Faça, nesta ordem:

1. Localize cada ocorrência a trocar (`rg` na raiz, incluindo arquivos minificados
   e valores URL-encoded). Liste o que encontrou — arquivo e contagem — **antes de editar**.
2. Se algum valor de destino estiver como "(PERGUNTAR...)", pergunte ao dono e espere a resposta.
3. Aplique as trocas por busca-e-substituição pontual. Não reformate, não refatore,
   não remova nada além do que a troca exige, e respeite as regras do `CLAUDE.md`
   (principalmente: não apagar o script do payload do app).
4. Rode `/verificar`.
5. Resuma o que mudou, arquivo por arquivo.
