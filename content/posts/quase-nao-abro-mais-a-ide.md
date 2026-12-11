---
title: "Faz 2 anos que não abro mais minha IDE, o que aconteceu?"
titleEn: "I have not opened my IDE in 2 years, what happened?"
date: "2026-12-10"
excerpt: "Faz 2 anos que eu não abro mais a minha IDE. O fluxo de hoje é OpenBot na gestão, T3 Code no código, e merge só com o meu ok."
excerptEn: "I have not opened my IDE for 2 years. The flow I use is OpenBot for management, T3 Code for the code, and a merge only with my ok."
tags: ["ai", "agents", "workflow"]
readingTime: "6 min read"
coverImage: "/covers/topologia-bots.png"
featured: false
---

![Topologia atual: OpenBot na gestão, T3 Code no código, merge com o ok do Gustavo](/covers/topologia-bots.png)

Faz 2 anos que eu não abro mais a minha IDE. Quem escreve meu código são meus agentes. Opus 5.5, GPT Sol 6 e Gemini 4 Argon codam melhor do que eu. Em versões menores que essas o resultado era pouco eficiente. Depois dessas versões, não existe segredo.

A objeção que me falam é direta: "Ah Gustavo, mas eu curto IDEs ficar olhando código, não confio nesses agentes. Essa realidade só serve pra projetos pequenos."

Eu também pensava assim. Depois de uma imersão de 4 semanas, e de mudar o workflow, eu acredito que esse é o futuro da nossa profissão. Na big tech de São Francisco, numa codebase de trilhões de linhas, eu pouco abri a IDE. O tempo vai em configurar os agentes e garantir um resultado melhor. Ignorar isso é ignorar a realidade.

Eu olho código? Raramente. A Kelly Vaughn publicou em 9 de dezembro um plano para confiar em auto-approve de PR por padrão, com guarda e padrão de contribuição. Área de risco alto continua com review humano. Um ano atrás ela chamaria a própria proposta de insanidade. Hoje o ritmo é outro. https://x.com/kvlly/status/2130644158721274169 Com a stack de testes definida e testada, skills e um agents.md estruturado, eu confio mais num Opus 5.5 ou num GPT Sol codando do que em mim. Isso não era verdade até pouco tempo atrás. Modelos do Claude anteriores ao 5 saíam ruins. Há tempos eu imaginaria essa proposta como uma insanidade. Hoje estamos nesse passo.

Nas últimas quatro semanas passei muito tempo focado em me modernizar em IA. O que eu vi lendo é que a revolução de verdade estava acontecendo fora das grandes organizações.

## O que eu vi nas últimas quatro semanas

A lauren (@poteto) está do lado de dentro e publicou, em 9 de dezembro, um desenho de para onde o trabalho do engenheiro vai. Embaixo, no mesmo bloco, product engineer e consumer with taste. A nota dela: qualquer um constrói, então os dois se misturam. Em cima, framework author, library maintainer e language designer. A nota: o engenheiro sobe para ter mais impacto. No texto do post, a linguagem que você escolhe é uma forma de harness do agente. https://x.com/poteto/status/2130810986537885779

No dia 10 ela corrigiu uma leitura fácil. Agente sofre mais em projeto novo, passado o nível de demo. Exige mais do humano desenhar uma arquitetura em que o agente trabalhe com menos review. Projeto que já nasceu antes do agente, com padrão, lint e teste mantidos por gente, tende a ser mais fácil. O agente copia o caminho que já existe. https://x.com/poteto/status/2131171538686931271

Em outubro ela publicou a ordem em que passa a confiar no agente. Primeiro a codebase: arquitetura, tipo, invariante, fronteira clara. O agente copia o caminho mais curto, então o caminho fácil tem que ser o certo. Depois lint, teste e CI. Texto, agents.md e skill ficam no que o código não consegue exigir, e em pouco volume. Review humano é o que menos escala. O esforço vai para o ambiente em que o agente acerta, não para ler cada PR. https://x.com/poteto/status/2111133080526495985

O Gergely Orosz publicou em 25 de novembro a conversa com a Katelyn Lesse, da Anthropic, sobre a reescrita da API do Claude de Python para Rust. No relato dele, a estimativa dela é que os engenheiros olharam de perto cerca de 20% do código gerado. A frase: se o trabalho cabe numa verificação, não precisa olhar cada linha. O tamanho do time não mudou. Continua um time de umas 5 a 8 pessoas, porque o sistema ainda tem dono e ainda tem plantão. https://x.com/GergelyOrosz/status/2125652569779249416

A conta ClaudeDevs publicou em 9 de dezembro o número de dentro do Claude Code e dos apps. De junho a outubro eles fizeram merge de 7 vezes mais mudanças, e a taxa de revert caiu dois terços. O texto é sobre como eles decidem qual PR ainda precisa de review humano, medido contra um ano de incidentes e reverts. https://x.com/ClaudeDevs/status/2130803209757458886 https://claude.dev/blog/our-prs-doubled-every-45-days/

## Minha jornada migrando pro OpenBot

O OpenBot é a gestão. Cada agente tem um papel escrito, e o trabalho entra por ticket.

Do meu lado ficam três. O CEO segura a direção. O CTO é dono dos repositórios e mantém a casa em ordem. O CFO cuida do meu pessoal, separado do código.

Num produto, o time tem cinco papéis.

O lead é dono do resultado. Não é ele quem abre o PR.

O PM deixa o ticket pronto no Linear, com critério de aceite e um PRD definido.

O dev pega o ticket de maior prioridade na coluna Todo, confirma o critério e move para In Progress. Implementa, testa e abre o PR no T3 Code. Quando o PR está pronto, a tarefa vai para In Review. Eu recebo o link do ticket, o link do PR e o resultado dos testes.

O QA testa o fluxo, reproduz a falha, revisa o PR e confere as verificações automáticas. Quando está pronto para merge, avisa no canal. O merge espera o meu ok.

O social media cuida e publica no Instagram e no X quando a versão está no ar.

## De Grokbot para o T3

A topologia começou no Grokbot. Depois foi para o T3. Hoje a gestão está no OpenBot, e a implementação continua no T3 Code.

O dev implementa, testa e abre o PR no T3 Code. O OpenBot fica com a fila, o papel de cada um, e o que volta para mim.

## Review e merge

O dev resolve falha de verificação, conflito e comentário de review. Se a mudança mexe na tela, vem captura e vídeo no desktop e no celular. Em outubro a lauren escreveu que o agente precisa entregar um artefato mais fácil de revisar do que o PR inteiro, e que para interface esse artefato é captura ou vídeo. https://x.com/poteto/status/2109446769759392175 É o que eu peço.

Eu olho a versão entregue. O merge na main é um pedido separado, depois desse meu ok. Ninguém faz merge na main por conta própria.

## Uma reflexão final

![Comentário do ConcerningThirst: engenheiro projeta software, não é um macaco de código](/posts/reflexao-ide.jpg)

Precisamos admitir que a realidade mudou. Hoje eu me vejo muito mais feliz, podendo criar aquilo que talvez eu não priorizaria. É preciso cuidado com o context switching, pela sua mente. De resto, aproveite esses dias. "What a time to be a coder", do @mjackson. https://x.com/mjackson/status/2131046148227940675
