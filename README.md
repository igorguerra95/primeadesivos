# Prime Adesivos — Design de Interiores

Site oficial e catálogo técnico da **Prime Adesivos**, especializado em soluções para **design de interiores**:
- **Envelopamento**: Renovação limpa de armários planejados, cozinhas, portas e mobiliário.
- **Películas**: Controle solar Nano Cerâmica para sacadas e fachadas envidraçadas, além de jateadas e privacidade.
- **Decorativo**: Revestimentos arquitetônicos táteis em mármore, madeira, linho e aço escovado.
- **PPF de Superfícies**: Proteção invisível em TPU de 200 micras para tampos de mesa, ilhas gourmet e laca.
- **Setor do Cliente**: Portal interativo para arquitetos, marcenarias e clientes cadastrarem bobinas e sobras de projeto diretamente no catálogo.

---

## Como publicar no GitHub e ativar a página (GitHub Pages)

### 1. Subir o projeto para um repositório no GitHub
No terminal, dentro da pasta do projeto:

```bash
git init
git add .
git commit -m "Versão inicial Prime Adesivos"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/prime-adesivos.git
git push -u origin main
```

### 2. Ativar o GitHub Pages automaticamente
O projeto já inclui o fluxo automático em `.github/workflows/deploy.yml` e está configurado com `base: './'` no `vite.config.ts` para funcionar em qualquer subcaminho do GitHub Pages.

1. Acesse seu repositório no GitHub.
2. Vá em **Settings** (Configurações) > **Pages** (no menu lateral esquerdo).
3. Em **Build and deployment > Source**, selecione **GitHub Actions**.
4. Aguarde cerca de 1 minuto na aba **Actions**. Assim que o fluxo finalizar, o endereço público do seu site aparecerá na tela (`https://SEU-USUARIO.github.io/prime-adesivos/`).

---

## Desenvolvimento Local

```bash
npm install
npm run dev
```

Para testar a compilação de produção localmente:

```bash
npm run build
npm run preview
```
