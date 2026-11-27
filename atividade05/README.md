# Atividade Prática 05 - Programação para Web 2

Esta atividade continua a Atividade 04. O sistema tem cadastro e login, tarefas e projetos no PostgreSQL, upload de anexo para o Supabase e e-mail de confirmação pelo Resend.

## Como rodar

É preciso ter Node.js, npm e PostgreSQL 16. O Docker é opcional para subir o banco e o frontend.

1. Na pasta `backend-projetos`, copie `.env.example` para `.env`. Preencha os dados do banco, um `JWT_SECRET` privado, as variáveis do Supabase e as do Resend. O `.env` é ignorado pelo Git.
2. Na pasta `atividade05`, rode `docker compose up -d db`. Se não tiver Docker, use um PostgreSQL local e ajuste `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASS` e `DB_NAME` no `.env`.
3. Em `backend-projetos`, rode `npm ci`, `npm run migration:run` e `npm run start:dev`. O backend fica em `http://localhost:3000`.
4. Em `frontend`, rode `npm ci` e `npm run dev`. Abra `http://localhost:5173`. O frontend usa o proxy `/api` para falar com o backend.

O `npm run seed` é opcional, mas apaga as tarefas e os projetos que já estiverem no banco. Também dá para subir o frontend pelo Docker com `docker compose up -d --build frontend`. As portas 5432 e 5173 precisam estar livres; pare a Atividade 04 antes, se ela estiver rodando.

Neste computador, precisei executar `$env:NODE_OPTIONS='--use-system-ca'` no PowerShell antes de iniciar o backend para o Node acessar Supabase e Resend.

## Anexos

Crie no Supabase um bucket público chamado `anexos`. No `.env` do backend, preencha `SUPABASE_URL`, `SUPABASE_SERVICE_KEY` e `SUPABASE_BUCKET=anexos`. A chave de serviço não deve ir para o frontend nem para o Git.

Depois de entrar no sistema, crie uma tarefa e clique no clipe para enviar um PNG, JPEG, WEBP, GIF ou PDF de até 5 MB. O arquivo é enviado no campo `arquivo`. A API salva o anexo no bucket com um nome gerado por UUID, grava a URL na tarefa e mostra o link **ver anexo**. Como o bucket é público, não use arquivos privados.

O roteiro mostra primeiro o `diskStorage` do Multer para salvar em `./uploads`. Nesta versão final, usei o buffer do Multer para enviar ao bucket; não há uma rota separada para salvar em disco.

## E-mail

Configure `RESEND_API_KEY` e `MAIL_FROM` no `.env` do backend. Ao criar uma tarefa, o sistema tenta enviar o e-mail **Nova tarefa criada** para o endereço do usuário logado. Se o envio falhar, a tarefa continua salva.

Com `onboarding@resend.dev` e sem domínio verificado, o teste deve usar o e-mail permitido pela conta Resend.

## O que foi testado

Testei cadastro, login, CRUD, upload de imagem, gravação da URL no PostgreSQL e abertura do arquivo pela URL pública. O Resend aceitou o envio e o e-mail chegou à caixa de entrada do Gmail. Usei um banco temporário nos testes; quem clonar o projeto precisa configurar seu próprio banco e executar as migrations.
