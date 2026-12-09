# Integração de itens com Open5e

Esta integração consulta a API v2 da Open5e no servidor. O catálogo combina os endpoints de itens comuns (`/v2/items/`) e itens mágicos (`/v2/magicitems/`); os parâmetros usados e a resposta esperada estão implementados em [`fetch-items.ts`](./fetch-items.ts) e [`schema.ts`](./schema.ts).

## Documentação oficial

- [Raiz da API v2](https://api.open5e.com/v2/) — navegue pelos recursos disponíveis.
- [Endpoint de itens](https://api.open5e.com/v2/items/) — resposta e filtros para itens comuns.
- [Endpoint de itens mágicos](https://api.open5e.com/v2/magicitems/) — resposta e filtros para itens mágicos.
- [Documentação geral da API](https://open5e.com/api-docs) — visão geral de busca, filtros, ordenação e paginação.
- [ReDoc](https://api.open5e.com/schema/redoc/) — referência navegável dos endpoints e parâmetros.
- [Swagger UI](https://api.open5e.com/schema/swagger-ui/) — explore e experimente as operações da API.
- [Schema OpenAPI](https://api.open5e.com/schema/) — especificação da API em YAML ou JSON.
- [Repositório oficial da API](https://github.com/open5e/open5e-api) — código-fonte e instruções sobre a geração do schema.

As páginas dos endpoints e a interface navegável são úteis para inspecionar filtros e formatos de resposta. Se uma interface não carregar ou parecer incompleta, consulte o schema OpenAPI ou o repositório oficial.

## Parâmetros usados nesta integração

`fetchOpen5eItems` seleciona `/items/` ou `/magicitems/` pela fonte e envia:

- `page` e `limit` para paginação;
- `ordering=name` para ordenar por nome na origem;
- `name__icontains` quando há termo de busca;
- `category__in` com categorias separadas por vírgula quando há filtros.
- `rarity__in` com chaves de raridade separadas por vírgula quando há filtros. Esse parâmetro é enviado apenas ao endpoint de itens mágicos.

As raridades disponíveis são carregadas de [`/v2/itemrarities/`](https://api.open5e.com/v2/itemrarities/) e expostas ao frontend por `GET /api/catalog/rarities`. A resposta mantém os campos `name`, `key` e `rank` da Open5e; `rank` é usado para ordenar itens com nomes iguais em ordem crescente.

A resposta externa é validada pelo schema local antes de ser usada. A paginação global e a combinação das fontes são responsabilidade do serviço do catálogo.
