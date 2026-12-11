---
title: "Quase não abro mais a IDE"
date: "2026-12-10"
excerpt: "Como eu uso o OpenBot para a gestão, o T3 Code para implementar, e por que o merge só acontece com o meu ok."
excerptEn: "How I use OpenBot to run the work, T3 Code to implement, and why a merge waits for my ok."
tags: ["ai", "agents", "workflow"]
readingTime: "3 min read"
coverImage: "/covers/topologia-bots.png"
featured: false
---

![Topologia atual: OpenBot na gestão, T3 Code no código, merge com o ok do Gustavo](/covers/topologia-bots.png)

A objeção que me mandam é direta: "Ah Gustavo, mas eu curto IDEs ficar olhando código. Essa realidade só serve pra projetos pequenos."

Acredito que esse é o futuro da nossa profissão. Até pouco tempo atrás eu estava dentro de uma big tech de São Francisco, numa codebase de trilhões de linhas. Lá, pouco dev, ou quase nenhum, abre IDE. O tempo vai em configurar os agentes e garantir um resultado melhor. Na minha conta, uns 90%.

Eu olho código? Raramente. Com a stack definida, skills e um agents.md estruturado, eu confio mais num Opus 5.5 ou num GPT Sol codando do que em mim. Isso não era verdade até pouco tempo atrás. Modelos do Claude anteriores ao 5 saíam ruins. Com Argon 4 e Opus 5.5, passou a sair o que eu esperava.

## Como eu uso o OpenBot

O OpenBot é a gestão. Cada agente tem um papel escrito, e o trabalho entra por ticket.

Do meu lado ficam três. CEO, CTO e CFO. O CTO cuida dos repositórios pessoais. O CFO cuida do app de finanças da família.

No BuscaFull são cinco: lead, PM, dev, QA e social. No guia de estudos da PRF são três: lead, PM e dev.

O PM deixa o ticket pronto no Linear, com critério de aceite. O dev pega o de maior prioridade na coluna Todo, confirma o critério e move para In Progress.

## De Grokbot para o T3

A topologia começou no Grokbot. Depois foi para o T3. Hoje a gestão está no OpenBot, e a implementação continua no T3 Code.

O dev do BuscaFull e o dev da PRF implementam, testam e abrem o PR lá. O OpenBot fica com a fila, o papel de cada um, e o que volta para mim.

## Review e merge

O dev resolve falha de verificação, conflito e comentário de review. Quando o PR está pronto, a tarefa vai para In Review. Eu recebo o link do ticket, o link do PR e o resultado dos testes. Se a mudança mexe na tela, vem captura e vídeo no desktop e no celular.

No guia da PRF o PR é escrito em inglês. O recado no canal, do que mudou e de quais testes passaram, vem em português. Eu olho a versão entregue. O merge na main é um pedido separado, depois desse ok.

No BuscaFull o QA testa o fluxo, reproduz a falha, revisa o PR e confere as verificações automáticas. Quando está pronto para merge, avisa no canal. O merge espera o meu ok. Ninguém faz merge na main por conta própria.
