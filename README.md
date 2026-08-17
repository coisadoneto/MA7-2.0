# MA7 — PWA para navegador, Android e iOS

Esta versão mantém o mesmo design e o mesmo fluxo do protótipo anterior.

## Fluxo mantido

Menu inicial → Mapa → Fase 1 → 5 questões → Resultados → Menu inicial

- Fase 1 funcional
- Fases 2, 3 e 4 bloqueadas
- “Próxima questão” nas quatro primeiras
- “Finalizar” na quinta
- Gráfico de desempenho
- Botão para voltar ao menu inicial

## O que foi adicionado internamente

- `manifest.webmanifest`
- `service-worker.js`
- ícones PWA 192 × 192 e 512 × 512
- Apple Touch Icon para iPhone/iPad
- cache da interface para funcionamento offline
- banco demonstrativo local
- armazenamento no dispositivo das questões reais do ENEM carregadas quando houver internet

## Como funcionam as questões

Quando há internet, o aplicativo tenta consultar:

`https://api.enem.dev/v1/exams/{ano}/questions`

Ele prioriza questões de 2019 a 2023 e salva no aparelho um conjunto de questões textuais, que depois pode ser usado offline.

Se o aparelho já possuir questões salvas, o MA7 consegue sorteá-las sem internet.

Se for o primeiro uso e o aparelho estiver totalmente offline, o app usa o banco demonstrativo local para manter todo o protótipo funcional.

## Testar no VS Code

Na pasta do projeto:

```bash
python app.py
```

Abra:

`http://127.0.0.1:5000`

O Python é usado apenas como servidor local para teste. Depois que o projeto for publicado, o usuário final não precisa de Python.

## Publicação

Para a PWA funcionar como aplicativo instalado, publique a pasta em uma hospedagem HTTPS, por exemplo:

- GitHub Pages
- Netlify
- Cloudflare Pages
- Vercel
- servidor próprio com HTTPS

Depois da publicação, compartilhe o link.

## Android

1. Abra o link publicado no Chrome.
2. Use a opção de instalar/adicionar o app quando oferecida pelo navegador.
3. Depois de os arquivos serem armazenados no aparelho, a interface pode abrir offline.
4. Questões reais já armazenadas localmente também ficam disponíveis offline.

## iPhone / iPad

1. Abra o link publicado no Safari.
2. Toque em Compartilhar.
3. Escolha **Adicionar à Tela de Início**.
4. Abra o MA7 pelo ícone criado.

## Importante sobre “sem internet”

Uma PWA precisa chegar ao aparelho pelo menos uma vez para ser instalada/armazenada pelo navegador.

Depois disso, este projeto possui os arquivos necessários para abrir a interface offline.

O banco demonstrativo funciona desde o primeiro carregamento instalado. Questões reais da ENEM.dev tornam-se offline depois que forem carregadas e salvas no dispositivo ao menos uma vez.

## Arquivos

- `index.html` — interface
- `styles.css` — mesmo visual do protótipo anterior
- `app.js` — navegação, sorteio, offline e resultados
- `manifest.webmanifest` — instalação como PWA
- `service-worker.js` — cache offline
- `icons/` — ícones Android/iOS
- `app.py` — apenas servidor local de teste
