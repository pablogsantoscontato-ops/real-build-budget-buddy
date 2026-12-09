# PC Orçamento

This project was built with [Lovable](https://lovable.dev).

## Atendimento local

Atlas consulta uma biblioteca de respostas dentro do próprio código. Não usa IA externa, API, chaves ou cobrança por mensagem. A conversa, os orçamentos e as notas são salvos no navegador e não sincronizam entre aparelhos. Perguntas sem resposta cadastrada recebem uma indicação clara dessa limitação.

## Hospedagem estática

O workflow `.github/workflows/deploy.yml` usa `oven-sh/setup-bun@v2`, instala as dependências com `bun install --frozen-lockfile` (incluindo o Vite), executa `bun run build` e publica **somente a pasta `dist`** com as actions oficiais `actions/upload-pages-artifact` e `actions/deploy-pages`. O arquivo `bun.lock` versionado controla as versões; não há instalação nem cache de npm.

### Ativar a publicação

1. Use o repositório **real-build-budget-buddy**, com o código na branch `main`.
2. No GitHub, abra **Settings → Pages → Build and deployment → Source** e selecione **GitHub Actions**.
3. Envie uma alteração à branch `main` ou execute **Actions → Publicar no GitHub Pages → Run workflow**.
4. Após a execução terminar com sucesso, abra **https://pablogsantoscontato-ops.github.io/real-build-budget-buddy/**. O job de publicação também mostra esse link.

O workflow define `GITHUB_PAGES=true`: Vite, rotas, logo, fotos, scripts, CSS e favicon usam o caminho-base `/real-build-budget-buddy/`. A pré-visualização do Lovable e o desenvolvimento continuam em `/`. Para gerar o mesmo pacote localmente, instale Bun:

```sh
bun install --frozen-lockfile
GITHUB_PAGES=true bun run build
bun scripts/prepare-pages.mjs
```

O build gera HTML estático das páginas e uma entrada SPA própria do TanStack para a raiz. O servidor é usado apenas durante a geração, nunca na hospedagem. O preparo valida os HTMLs e seus caminhos de assets, transforma `dist/client` em `dist`, exclui arquivos de servidor e coloca `index.html` na raiz. Inclui `.nojekyll` e um **`404.html` idêntico ao `index.html`**: quando o GitHub não encontra um endereço diretamente, o TanStack carrega a página correspondente no navegador sem HashRouter. As outras cinco páginas também têm seu próprio `index.html` pré-renderizado. Links diretos e atualizações conservam o caminho, parâmetros e fragmentos. O GitHub pode responder com status HTTP 404 nesse fallback, mesmo exibindo corretamente a página.

Orçamentos, notas e conversa permanecem apenas no navegador. Os dados já salvos na pré-visualização não são transferidos automaticamente para o domínio do GitHub Pages. A logo e a fotografia são arquivos locais empacotados; fontes Google ainda requerem conexão para serem carregadas, com fontes alternativas quando indisponíveis. Esta configuração não publica por si só: é necessário ativar Pages e executar o workflow no GitHub.

O `.env` gerenciado contém apenas configurações públicas de conexão e chaves publicáveis; não é necessário adicionar segredo para publicar este site local. Nunca inclua chaves privadas em variáveis `VITE_*` nem as envie ao repositório.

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
