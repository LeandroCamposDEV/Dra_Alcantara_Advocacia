# Alcântara Advocacia - Landing Page

Landing Page moderna, responsiva e de alta conversão desenvolvida para o escritório da Dra. Helena Alcântara, especialista em Direito de Família e Direito Previdenciário. O projeto foca em transmitir autoridade, empatia e confiança, utilizando gatilhos diretos de contato via WhatsApp.

## 🚀 Tecnologias Utilizadas

O projeto foi construído utilizando as seguintes ferramentas modernas do ecossistema front-end:

- **React 18**: Biblioteca focada em interfaces de usuário componentizadas.
- **Vite**: Bundler super rápido e servidor de desenvolvimento.
- **Tailwind CSS**: Framework CSS utilitário para design rápido, responsivo e baseado na paleta de cores jurídica (*brand-navy* e *brand-gold*).
- **Framer Motion**: Biblioteca para animações fluidas (reveal animations no scroll, stagger list, hover effects).
- **Lucide React**: Biblioteca de ícones elegantes e minimalistas em formato SVG.

## 📁 Estrutura do Projeto

- `src/App.jsx`: Componente principal que contém toda a estrutura e comportamentos lógicos (menu mobile, sanfona do FAQ).
- `src/index.css`: Ponto de entrada do Tailwind, ondem ficam as classes utilitárias base e integrações de design.
- `tailwind.config.js`: Contém o tema tipográfico completo (Playfair Display e Inter) e a paleta de cores exclusiva do projeto.
- `public/`: Contém os assets estáticos gerados, como `helena_office.png` e logo, além da foto original para o hero e a favicon.

## 💻 Como Rodar o Projeto

1. Certifique-se de ter o [Node.js](https://nodejs.org/) instalado.
2. Clone o repositório ou descompacte o projeto localmente.
3. Acesse a pasta via terminal e instale as dependências:
   ```bash
   npm install
   ```
4. Inicie o servidor local de desenvolvimento:
   ```bash
   npm run dev
   ```
5. Acesse no navegador o link que o terminal retornar (geralmente `http://localhost:5173`).

## 📦 Como Fazer o Build para Produção (Vercel, Netlify, etc)

Para criar os arquivos de produção totalmente otimizados e minificados, rode:
```bash
npm run build
```
Os arquivos prontos para o deploy serão gerados na pasta `/dist`. Caso esteja usando o Vercel ou Netlify interligado ao GitHub, esse comando será executado automaticamente pela plataforma.

## 📝 Próximos Passos (To-Do)

Caso deseje expandir ou modificar, atente-se a:
- Ajustar ou revisar o link de redirecionamento no WhatsApp (na *Hero Section* e nas respostas do *FAQ*).
- Personalizar os links sociais no *Footer* conforme o perfil oficial do escritório em cada rede.
- Substituir placeholders nas metatags (`index.html`) e integrar Google Analytics conforme evolução de acessos.

---
Desenvolvido com foco em UX/UI e Copywriting Persuasivo.
