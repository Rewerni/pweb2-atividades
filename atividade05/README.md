# Atividade Prática 05 — Programação para Web 2

Continuação da Atividade 04: CRUD de tarefas e projetos com login por cookie, upload de anexos para Supabase Storage e aviso de tarefa criada por Resend.

## Requisitos

Node.js, npm, PostgreSQL 16 e, para o frontend em container, Docker. O backend roda na porta 3000 e o frontend na porta 5173.

## Iniciar

1. Em `backend-projetos`, copie `.env.example` para `.env` e preencha as variáveis necessárias. Escolha um `JWT_SECRET` longo e privado. O `.env` não deve ser enviado ao Git.
2. Na pasta `atividade05`, inicie o PostgreSQL com `docker compose up -d db`. Se não tiver Docker, use um PostgreSQL local e ajuste `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASS` e `DB_NAME` no `.env`.
3. Em `backend-projetos`, execute `npm ci`, `npm run migration:run` e `npm run start:dev`. O comando `npm run seed` é opcional e **apaga e recria** as tarefas e projetos do banco configurado; não o execute sobre dados que deseja manter.
4. Em `frontend`, execute `npm ci` e `npm run dev`. Acesse `http://localhost:5173`. O Vite encaminha `/api` ao backend. Alternativamente, `docker compose up -d --build frontend` serve o frontend em 5173.

Os containers e o volume Docker desta atividade usam nomes próprios da Atividade 05. As portas 5432 e 5173 precisam estar livres; se a Atividade 04 estiver rodando, pare seus serviços antes de iniciar estes.

Neste Windows, o Node precisou usar os certificados do sistema para alcançar Supabase e Resend. Antes de iniciar o backend em um terminal PowerShell, execute `$env:NODE_OPTIONS='--use-system-ca'`. Essa opção não contém credenciais.

## Supabase e anexos

Crie um projeto Supabase e um bucket **público** chamado `anexos`. Coloque a URL do projeto em `SUPABASE_URL`, a chave `service_role` em `SUPABASE_SERVICE_KEY` e o nome do bucket em `SUPABASE_BUCKET`. Mantenha a chave somente no `.env` do backend. Sem esses dados, a API retorna erro claro e não afirma que houve upload.

Após entrar, crie uma tarefa e use o botão de clipe para enviar um PNG, JPEG, WEBP, GIF ou PDF de até 5 MB. A API recebe `multipart/form-data` no campo `arquivo`, salva em `tarefas/<UUID>.<extensão>` no bucket e grava a URL pública em `tarefas.anexoUrl`. O link **ver anexo** aparece na listagem. Como o bucket é público, não envie arquivos privados.

O roteiro também apresenta `diskStorage` do Multer, que grava em `./uploads` para aprender o fluxo local. Esta entrega usa o buffer limitado a 5 MB e o bucket como destino final. A pasta `uploads/` está ignorada pelo Git caso você faça a demonstração em disco separadamente.

## Resend

Configure `RESEND_API_KEY` e `MAIL_FROM` no `.env` do backend. Após criar uma tarefa, a API tenta enviar para o e-mail do usuário autenticado uma mensagem com assunto **Nova tarefa criada**. A criação da tarefa continua válida mesmo se o envio falhar. Sem chave, o backend apenas registra um aviso.

Para testar com `onboarding@resend.dev` sem domínio verificado, cadastre no sistema o endereço permitido pela sua conta Resend e confirme o recebimento após criar uma tarefa. Em produção, use domínio e remetente verificados.

## Validação e limites

O upload real ao bucket e o acesso público ao arquivo foram testados. A API do Resend aceitou o envio de teste, e o titular confirmou pessoalmente o recebimento do e-mail na caixa de entrada do Gmail. As credenciais ficam apenas no `.env`, ignorado pelo Git. O backend mantém o segredo JWT de exemplo da aula como fallback: configure um `JWT_SECRET` privado antes de expor a aplicação fora de um ambiente didático local.
