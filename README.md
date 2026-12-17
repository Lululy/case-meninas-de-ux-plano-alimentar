# Case de UX — Plano alimentar

Documentação do case sobre como pessoas que seguem um plano alimentar lidam com alimentos caros ou indisponíveis durante as compras de supermercado.

## Objetivo do case

Investigar como as pessoas decidem substituir um item do plano alimentar quando ele está caro demais ou em falta, quais critérios e fontes usam e como nutricionistas orientam essas adaptações.

**Pergunta de pesquisa:** Como pessoas que seguem um plano alimentar decidem substituir um item quando ele está caro demais ou em falta no supermercado?

## Escopo e públicos

1. **Pessoas que seguem um plano alimentar:** entender experiências reais de compra e substituição, incluindo o que fazem diante de preço alto ou indisponibilidade.
2. **Nutricionistas:** compreender critérios profissionais e como orientam substituições para ajudar clientes a adaptar o plano sem abandoná-lo.

As respostas dos dois públicos devem ser analisadas separadamente. A pesquisa não deve prescrever equivalências nutricionais; decisões clínicas cabem a profissionais qualificados.

## Etapas do processo

1. **Desk research — documentada:** reúne contexto e fontes públicas sobre preços, acesso à alimentação e diretrizes; explicita o que essas fontes não permitem concluir sobre decisões individuais.
2. **Pesquisa quantitativa — em planejamento:** serão preparados dois formulários no Google Forms, um para cada público. O objetivo é mapear experiências, decisões, critérios e orientações relatadas.
3. **Análise quantitativa — após a coleta:** organizar os resultados de cada público, registrar método, quantidade e perfil das respostas, limitações da amostra e padrões observados. Não generalizar além do que a amostra permite.
4. **Pesquisa qualitativa — etapa posterior:** usar os achados quantitativos para selecionar temas e perfis diversos para entrevistas, aprofundando situações e motivos.
5. **Síntese do case:** documentar decisões, evidências, limitações e aprendizados por etapa.

## Evidência, hipóteses e limites

- Dados de mercado e de orçamento ajudam a contextualizar o problema, mas não mostram, por si só, como uma pessoa com plano alimentar decide substituir um alimento.
- Improviso, abandono do plano, critérios de escolha e confiança em fontes devem ser tratados como questões a investigar até que haja dados da pesquisa com os públicos.
- Não apresentar associação como causa, nem tratar uma amostra de conveniência como representativa da população.
- Diferenciar claramente fatos documentados, hipóteses, decisões de pesquisa e lacunas.
- Toda afirmação baseada em fonte deve ter link verificável junto ao texto no documento do case.

## Artefato principal

Abra [`index.html`](./index.html) para consultar o case. O arquivo reúne as etapas em páginas internas com navegação lateral e busca. Ele é o único HTML principal: novas etapas devem ser adicionadas nele, preservando o que já foi construído, salvo quando houver pedido explícito para mover, alterar ou remover conteúdo.

O conteúdo deve permanecer em português brasileiro, com linguagem objetiva, títulos H1 e H2, frases curtas de contexto e listas quando ajudarem a leitura. Não inventar resultados, dados, citações ou referências.

## Estrutura do projeto

```text
.
├── index.html                 # Case e páginas internas
├── assets/
│   ├── css/main.css           # Estilos
│   ├── js/main.js             # Navegação e interações
│   ├── icons/                 # Ícones
│   └── images/                # Imagens
├── docs/
│   └── documentacao-discovery-ux-dieta.md  # Contexto original do discovery
└── README.md                  # Visão geral e instruções do projeto
```

Materiais de aulas, gravações e transcrições não fazem parte do site. O arquivo `AGENTS.md` contém instruções de trabalho locais e é excluído pelo `.gitignore`.

## Como trabalhar nas próximas atualizações

1. Abra o projeto e leia o `AGENTS.md` e o `index.html` atuais antes de alterar conteúdo.
2. Edite a página interna correspondente no `index.html`; não crie outro HTML para a mesma etapa.
3. Atualize o README quando mudar o escopo, a sequência ou o status das etapas.
4. Confira os links, a navegação e a visualização local antes de publicar.
5. Agrupe os arquivos relacionados a uma mesma mudança em um commit com mensagem clara e envie o commit ao repositório remoto.

## Publicação no GitHub

Repositório público: [Lululy/case-meninas-de-ux-plano-alimentar](https://github.com/Lululy/case-meninas-de-ux-plano-alimentar). Site publicado: [Jornada Meninas de UX — Planejamento Alimentar](https://lululy.github.io/case-meninas-de-ux-plano-alimentar/).

O GitHub Pages publica a raiz da branch `main`. O repositório contém o `index.html`, seus arquivos CSS e JavaScript e a documentação de discovery revisada em `docs/`. Arquivos brutos de estudo, documentos de trabalho e gravações permanecem locais e são excluídos pelo `.gitignore`. Como o repositório é público, todo arquivo versionado pode ser visto por qualquer pessoa.

Para atualizar o case, trabalhe na cópia local conectada ao repositório, altere os arquivos existentes e registre cada mudança lógica em um commit. Um commit pode incluir vários arquivos relacionados; não é necessário criar um commit para cada arquivo. Não crie cópias como `index-v2.html` ou `index-final.html`: o `index.html` permanece como a única página principal. Materiais de aulas, gravações e transcrições ficam fora do repositório; não inclua senhas, tokens ou outros dados privados.
