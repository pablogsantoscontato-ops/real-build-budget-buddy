# PC Orçamento

This project was built with [Lovable](https://lovable.dev).

## Atendimento local

Atlas consulta uma biblioteca de respostas dentro do próprio código. Não usa IA externa, API, chaves ou cobrança por mensagem. A conversa, os orçamentos e as notas são salvos no navegador e não sincronizam entre aparelhos. Perguntas sem resposta cadastrada recebem uma indicação clara dessa limitação.

## Hospedagem estática

As seis páginas são pré-renderizadas em HTML. O workflow `.github/workflows/deploy.yml` instala as dependências com `npm ci`, executa `npm run build` e publica **somente a pasta `dist`** com as actions oficiais `actions/upload-pages-artifact` e `actions/deploy-pages`. O arquivo `package-lock.json` versionado permite a instalação reproduzível.

### Ativar a publicação

1. Use o repositório **real-build-budget-buddy**, com o código na branch `main`.
2. No GitHub, abra **Settings → Pages → Build and deployment → Source** e selecione **GitHub Actions**.
3. Envie uma alteração à branch `main` ou execute **Actions → Publicar no GitHub Pages → Run workflow**.
4. Após o workflow terminar, o endereço será `https://<seu-usuario>.github.io/real-build-budget-buddy/`; a execução também mostra o link publicado.

O workflow define `GITHUB_PAGES=true`: Vite e as rotas usam o caminho-base `/real-build-budget-buddy/`. A pré-visualização do Lovable e o desenvolvimento continuam em `/`. Para gerar o mesmo pacote localmente, use Node.js 24:

```sh
npm ci
GITHUB_PAGES=true npm run build
node scripts/prepare-pages.mjs
```

O preparo valida os seis HTMLs e seus caminhos de assets, transforma `dist/client` em `dist` e exclui os arquivos de servidor. Inclui `.nojekyll` e um `404.html` que encaminha os endereços conhecidos sem barra final para suas páginas estáticas, preservando parâmetros e fragmentos; endereços e assets desconhecidos continuam como não encontrados. Cada rota tem seu próprio `index.html`, portanto abrir links diretamente e atualizar a página não depende de servidor nem de HashRouter.

Orçamentos, notas e conversa permanecem apenas no navegador. Os dados já salvos na pré-visualização não são transferidos automaticamente para o domínio do GitHub Pages. A logo e a fotografia são arquivos locais empacotados; fontes Google ainda requerem conexão para serem carregadas, com fontes alternativas quando indisponíveis. Esta configuração não publica por si só: é necessário ativar Pages e executar o workflow no GitHub.

## Build with Lovable

Open your project in the [Lovable editor](https://lovable.dev) and keep building.

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: connect the project to GitHub and every change made in Lovable is committed straight to your repository.
- **Full ownership**: this code is yours. Push to your repository and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Built with

- TanStack Start
- TypeScript
- React
- Tailwind CSS
