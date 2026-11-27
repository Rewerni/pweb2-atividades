# Atividade 05 — Anexos e e-mail

Esta atividade continua a 04. O sistema já tinha cadastro, login, tarefas e projetos. Aqui acrescentei o envio de anexos para o Supabase e um e-mail pelo Resend quando uma tarefa é criada.

## Como rodar

É preciso ter Node.js, npm e PostgreSQL 16. O Docker pode subir o banco e o frontend, mas não é obrigatório.

1. Em `backend-projetos`, copie `.env.example` para `.env` e preencha os dados do banco, `JWT_SECRET`, Supabase e Resend. Esse arquivo não vai para o Git.
2. Em `atividade05`, rode `docker compose up -d db`. Se não usar Docker, inicie um PostgreSQL local e ajuste os dados do banco no `.env`.
3. Em `backend-projetos`, rode `npm ci`, `npm run migration:run` e `npm run start:dev`. O backend fica em http://localhost:3000.
4. Em `frontend`, rode `npm ci` e `npm run dev`. Abra http://localhost:5173.

O comando `npm run seed` é opcional e apaga as tarefas e os projetos que já estiverem no banco. Se a Atividade 04 estiver rodando, pare-a antes para liberar as portas. Neste computador, precisei definir `$env:NODE_OPTIONS='--use-system-ca'` no PowerShell antes de iniciar o backend para a conexão com Supabase e Resend funcionar.

## Anexos e e-mail

Crie no Supabase um bucket público chamado `anexos` e preencha `SUPABASE_URL`, `SUPABASE_SERVICE_KEY` e `SUPABASE_BUCKET=anexos` no `.env` do backend. Depois de entrar no sistema, o botão de clipe da tarefa aceita PNG, JPEG, WEBP, GIF ou PDF de até 5 MB. O arquivo fica no bucket, e o link **ver anexo** aparece na tarefa. Como o bucket é público, não envie arquivos privados.

O roteiro também mostra como salvar arquivos em disco com o Multer. Nesta versão usei o Multer para receber o arquivo e enviá-lo ao Supabase, que é o destino final; não há uma rota separada para salvar em disco.

Para o e-mail, preencha `RESEND_API_KEY` e `MAIL_FROM` no `.env`. Quando alguém cria uma tarefa, o sistema tenta enviar o aviso ao e-mail dessa pessoa. A tarefa continua salva mesmo se o e-mail falhar. Sem domínio verificado no Resend, o teste deve usar o endereço permitido pela conta.

## O que testei

Testei cadastro, login, tarefas, upload de imagem, gravação do link no PostgreSQL e abertura do arquivo. O Resend aceitou o envio, e confirmei que o e-mail chegou ao Gmail. Usei um banco temporário: quem clonar o projeto precisa configurar seu próprio banco e rodar as migrations.
