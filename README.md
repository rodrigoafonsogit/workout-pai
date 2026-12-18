# Treino do Pai

**Uma app de treino feita à medida para o meu pai usar no ginásio.**

[**Ver a app →**](https://workout-pai.vercel.app)

Web app mobile-first que guia um plano semanal de três treinos. Cada exercício tem vídeos reais gravados no ginásio, séries para marcar, o peso usado da última vez e um temporizador de descanso. Instala-se no ecrã principal como uma app nativa e é usada todas as semanas.

<p>
  <img src="docs/inicio.jpg" width="250" alt="Página inicial" />
  <img src="docs/treino.jpg" width="250" alt="Treino com vídeo do exercício" />
  <img src="docs/inicio-escuro.jpg" width="250" alt="Modo escuro" />
</p>

No computador, a app aparece ao lado de uma apresentação do projeto:

<img src="docs/desktop.jpg" alt="Versão de computador" />

## Funcionalidades

- **Plano semanal:** Push (segunda), Pull (quarta) e Pernas e braços (sexta). O treino do dia é destacado automaticamente e há uma vista da semana.
- **Vídeos reais de cada exercício:** gravados no ginásio, convertidos de 4K HEVC para 720p H.264 e cortados sem tempos mortos (cada vídeo passa de dezenas de MB para 1 a 3 MB). Até dois vídeos por exercício, com seletor.
- **Registo de pesos:** mostra o peso do último treino e guarda o de hoje ao concluir. Se o treino não for concluído, os pesos ficam guardados automaticamente no dia seguinte.
- **Acompanhamento do treino:** séries para marcar, progresso por exercício, destaque do exercício atual e avanço automático para o seguinte.
- **Temporizador de descanso:** com vibração e som, baseado em timestamps para continuar certo com o ecrã desligado.
- **Acessível para um utilizador mais velho:** letra e botões grandes, alto contraste, modo claro e escuro, interface em português de Portugal.
- **PWA:** manifest e ícones para instalar no ecrã principal do iPhone e do Android.

## Decisões técnicas

- **Sem backend:** todo o conteúdo vem de um único ficheiro tipado (`data/treinos.ts`) e as páginas são geradas estaticamente (SSG). O progresso e os pesos ficam em `localStorage`, por isso não há contas nem base de dados.
- **Conteúdo separado da interface:** acrescentar um exercício ou trocar um vídeo é editar um objeto em `data/treinos.ts`, sem mexer em componentes.
- **Leitor de vídeo universal:** o mesmo componente aceita YouTube (normal, `youtu.be` e Shorts), `.mp4` locais e imagens ou GIFs, e mostra "Vídeo em breve" quando falta o ficheiro.
- **Zero dependências além de Next.js e React:** ícones em SVG próprios, sem bibliotecas de UI.

## Tecnologias

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Vercel

## Correr localmente

Precisas do Node.js 22 ou mais recente.

```bash
npm install
npm run dev
```

Abre http://localhost:3000. Cada push para o `main` faz deploy automático na Vercel.

---

## Manual de edição

### Editar os treinos

**Só precisas de mexer em `data/treinos.ts`.** No topo do ficheiro há instruções.

- Para **adicionar um exercício**, copia um bloco `{ id, nome, series, repeticoes, descansoSeg, notas, videos }` e altera-o.
- A ordem no ficheiro é a ordem no ecrã.
- `repeticoes` é texto: `"10"`, `"8-10"`, `"30 seg"`, `"até à falha"`.
- `descansoSeg` (opcional) ativa o botão do temporizador de descanso.
- O `id` tem de ser único dentro do treino, porque é com ele que as séries marcadas ficam guardadas no telemóvel.

### Adicionar vídeos

Cada exercício aceita até 2 vídeos, cada um com uma etiqueta (por exemplo `"Explicação"` e `"Pai a fazer"`). Com 2 vídeos aparecem botões para alternar entre eles.

```ts
videos: [
  { label: "Explicação", url: "https://youtu.be/dQw4w9WgXcQ" },
  { label: "Pai a fazer", url: "/videos/supino-pai.mp4" },
],
```

**Opção A: YouTube (recomendado)**
1. Carrega o vídeo no YouTube com visibilidade **Não listado** (só quem tem o link o vê).
2. Copia o link (`youtube.com/watch?v=…`, `youtu.be/…` ou `youtube.com/shorts/…`) e cola-o no `url`.
3. A app converte o link para embed automaticamente. Os Shorts aparecem na vertical.

**Opção B: ficheiro .mp4**
1. Põe o ficheiro em `public/videos/`, por exemplo `public/videos/supino-pai.mp4`.
2. No `url`, escreve `"/videos/supino-pai.mp4"`.
3. Usa vídeos curtos e comprimidos (idealmente menos de 20 MB cada). O GitHub recusa ficheiros com mais de 100 MB e o repositório fica pesado depressa. Para vídeos grandes, usa o YouTube.

Enquanto o URL tiver a palavra `SUBSTITUIR` (ou se o ficheiro não existir), aparece "Vídeo em breve".

### Pesos e progresso

- Em cada exercício aparece o peso do **último treino** (ou "Primeiro registo") e um campo **Peso de hoje** (aceita decimais, ex.: 7,5).
- Ao carregar em **Concluir treino**, os pesos de hoje passam a ser o "último treino" da próxima vez. Se o treino não for concluído, os pesos são guardados automaticamente quando o treino voltar a ser aberto noutro dia.
- Exercícios com o mesmo `id` em treinos diferentes (ex.: press de ombros no Push e no Pull, tríceps no Push e na sexta) partilham o mesmo peso.
- Tudo fica guardado no telemóvel (localStorage): não há base de dados nem login. Se se apagar os dados do browser ou se mudar de telemóvel, o histórico recomeça.
- Para exercícios sem carga (ex.: abdominais), usa `semPeso: true` em `data/treinos.ts`.

### Deploy na Vercel

1. Cria um repositório no GitHub e faz push deste projeto:
   ```bash
   git init && git add . && git commit -m "Treino do Pai"
   git branch -M main
   git remote add origin https://github.com/rodrigoafonsogit/workout-pai.git
   git push -u origin main
   ```
2. Em https://vercel.com/new, importa o repositório. A Vercel deteta o Next.js sozinha, por isso basta carregar em **Deploy**.
3. A partir daí, cada `git push` (por exemplo depois de editar `data/treinos.ts`) faz um novo deploy automaticamente.

Em alternativa, com a CLI: `npx vercel` (e depois `npx vercel --prod`).

### Instalar no telemóvel

- **iPhone (Safari):** abrir o site → botão Partilhar → "Adicionar ao ecrã principal".
- **Android (Chrome):** abrir o site → menu ⋮ → "Instalar app" ou "Adicionar ao ecrã principal".

### Estrutura

```
data/treinos.ts          ← os treinos (é aqui que se edita)
app/page.tsx             ← página inicial
app/treino/[slug]/       ← páginas /treino/push, /treino/pull, /treino/misto
app/sobre/               ← página "Sobre este projeto"
app/opengraph-image.tsx  ← imagem de pré-visualização dos links
app/manifest.ts          ← manifest PWA
components/              ← página inicial, vista de treino, leitor de vídeo, painel do projeto
lib/tema.ts              ← cores de cada treino
public/icons/            ← ícones da app
public/videos/           ← os teus .mp4 (opcional)
```
