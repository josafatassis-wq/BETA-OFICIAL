# NEXO DELTA TECH — Website institucional

Website institucional responsivo inspirado na referência visual fornecida, com logótipo oficial, navegação, secções de serviços/ecossistema, formulários e base para gestão de conteúdos via Supabase.

## Stack
- Vite + JavaScript (ES modules)
- CSS responsivo
- Supabase PostgreSQL, Auth e Row Level Security
- Vercel

## Executar localmente
1. Instale Node.js 20 ou superior.
2. Na pasta do projecto, execute `npm install`.
3. Copie `.env.example` para `.env.local`.
4. Preencha `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY` com os dados do seu projecto Supabase.
5. Execute `npm run dev`.
6. Para validar a compilação: `npm run build`.

O website abre localmente no endereço indicado pelo Vite.

## Configurar Supabase
1. Crie um projecto Supabase.
2. Abra SQL Editor e execute `supabase/schema.sql`.
3. Copie Project URL e anon/publishable key para `.env.local`.
4. Em Authentication, crie o utilizador administrativo.
5. Atribua `app_metadata.role = admin` por mecanismo administrativo seguro. Não permita que o próprio utilizador altere esta informação e nunca coloque a `service_role` key no navegador.
6. Teste submissão de contacto, proposta e interesse em estágio com uma conta anónima e confirme que a leitura das submissões é recusada a visitantes.

## Backoffice
- URL: `/admin` ou `/admin.html`.
- Login Supabase por e-mail e palavra-passe.
- Apenas utilizadores cujo JWT contenha `app_metadata.role = admin` entram no painel.
- Permite actualizar o JSON público de configurações e consultar os pedidos recebidos.
- O painel não possui ainda um editor visual de páginas, biblioteca de media, workflow editorial, gestão de notícias/parceiros ou permissões granulares por departamento. Estes módulos devem ser especificados e desenvolvidos numa fase seguinte.

## Conteúdos e dados que exigem validação
- O nome legal foi inserido exactamente como fornecido na solicitação: `NEXO DELTA TECH — TECNOLOGIA E SERVISOS, LDA`. Confirmar a grafia legal antes de publicação definitiva.
- O NIF, contactos e e-mail foram inseridos conforme fornecidos.
- Os links oficiais de Facebook, Instagram, LinkedIn, TikTok e YouTube ainda não foram fornecidos. Os ícones aparecem como elementos pendentes e não apontam para páginas inventadas. Actualize os campos `socials` no Backoffice quando receber os links.
- Não foram inventados logótipos de parceiros nem notícias. A área correspondente está preparada para conteúdos reais.
- A integração SIGMA/SSO não foi simulada: os destinos de autenticação aguardam especificação e credenciais/API oficiais.
- JOZABANK é apresentado conforme a referência visual fornecida; confirmar designação comercial e conteúdo público antes do lançamento.

## Deploy na Vercel
1. Envie esta pasta para um repositório GitHub.
2. Importe o repositório na Vercel.
3. Framework preset: Vite.
4. Build command: `npm run build`.
5. Output directory: `dist`.
6. Configure `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY` em Project Settings > Environment Variables (Production, Preview e Development conforme necessário).
7. Faça Deploy.
8. Execute os testes de aceitação abaixo no domínio publicado.

## Segurança e produção
- Nunca publicar a chave `service_role` no frontend.
- Activar confirmação de e-mail e configurar SMTP de produção no Supabase antes de abrir contas.
- Configurar CAPTCHA/Turnstile ou protecção equivalente contra spam nos formulários.
- Configurar limites de taxa, alertas e backups no Supabase.
- Definir política de privacidade, termos, retenção e procedimento de resposta aos titulares antes de recolher dados reais.
- Rever as políticas RLS e testar com utilizadores anon, autenticados e admin.
- Configurar domínio, DNS, HTTPS e redireccionamentos.

## Testes de aceitação mínimos
- [ ] Navegação desktop e menu mobile.
- [ ] Todos os botões e links internos conduzem a secções ou acções válidas.
- [ ] Modais abrem e fecham por botão, clique exterior e tecla Escape.
- [ ] Formulários validam campos obrigatórios e consentimento.
- [ ] Submissões são gravadas no Supabase depois da configuração.
- [ ] Visitantes não conseguem ler pedidos submetidos.
- [ ] Utilizador sem `app_metadata.role=admin` não acede ao Backoffice.
- [ ] Administrador consegue actualizar configurações públicas.
- [ ] Contactos e links sociais publicados correspondem aos canais oficiais.
- [ ] Testes em telemóvel, tablet e desktop.

## Observação sobre fidelidade visual
A estrutura, a paleta, a hierarquia visual, os cartões, as faixas, os botões e o rodapé foram construídos para acompanhar a imagem de referência. Alguns elementos gráficos complexos do banner foram recriados em CSS/SVG e não são uma cópia pixel a pixel do ficheiro de referência. Para uma correspondência exacta, será necessário fornecer os ficheiros originais de fundo/arte do banner e da fotografia de formação, caso existam.
