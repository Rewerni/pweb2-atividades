# Atividade 01 — Categorias da loja

Usei o projeto da [aula do professor](https://github.com/paulohenriq/pweb2-aula03) e completei a parte de categorias no Laravel e na API Express. As telas de categorias do React já vinham prontas e passaram a mostrar os dados da API. Deixei o exemplo em PHP como estava.

## Como rodar

Com Docker, abra um terminal nesta pasta e execute:

```bash
docker compose up --build
```

Depois, abra:

- PHP: http://localhost:8091
- Laravel: http://localhost:8092/categorias
- API: http://localhost:8093/api/categorias
- React: http://localhost:8094/categorias

No Laravel, clique em uma categoria para ver seus produtos. No React, a listagem e o detalhe fazem a mesma consulta pela API. Também é possível conferir `http://localhost:8093/api/categorias/1`. Uma categoria que não existe, como a de ID 999, deve retornar 404 no Laravel e na API. As páginas e rotas de produtos continuam no projeto.

Se quiser subir só uma parte depois de editar, use `docker compose up --build mvc` para o Laravel ou `docker compose up --build api` para a API. Para parar os serviços, use `docker compose down`.

## Testes feitos aqui

Testei a API Express: a lista e o detalhe de categorias responderam 200, e uma categoria inexistente respondeu 404. As rotas anteriores de produtos também responderam como esperado. O frontend React compilou e suas URLs abriram. Não consegui executar o Laravel neste computador porque Docker, PHP e Composer não estão disponíveis; essa parte foi revisada pelo código, mas ainda precisa de um teste em execução.

Sem Docker, dá para iniciar a API e o React com `npm install` em `03-api-react/api` e `03-api-react/web`. No PowerShell, rode `$env:PORT='8093'` antes de `npm start` na pasta da API. Na pasta do React, rode `npm run dev -- --port 8094`.
