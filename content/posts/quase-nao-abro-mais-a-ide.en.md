---
title: "I have not opened my IDE in 2 years, what happened?"
---

![Current topology: OpenBot for management, T3 Code for the code, merge with Gustavo's ok](/covers/topologia-bots.png)

I have not opened my IDE for 2 years. My agents write my code. Opus 5.5, GPT Sol 6, and Gemini 4 Argon code better than I do. On smaller versions than these, the result was inefficient. After these versions, there is no secret.

The objection I hear is direct: "Ah Gustavo, but I like IDEs, staring at code. I don't trust these agents. That reality only works for small projects."

I used to think that too. After a 4-week immersion, and after changing the workflow, I believe this is the future of our profession. At a San Francisco big tech, on a codebase of trillions of lines, I barely opened the IDE. The time goes into configuring the agents and getting a better result. Ignoring this is ignoring reality.

Do I look at code? Rarely. On December 9, Kelly Vaughn published a plan to trust auto-approve of PRs by default, with a guard and a contribution standard. High-risk areas still have human review. A year ago she would have called her own proposal insanity. Today the pace is different. https://x.com/kvlly/status/2130644158721274169 With the test stack defined and tested, skills, and a structured agents.md, I trust an Opus 5.5 or a GPT Sol writing code more than I trust myself. That was not true until recently. Claude models before 5 came out bad. A while back I would have imagined this proposal as insanity. Today we are at that step.

In the last four weeks I spent a lot of time focused on modernizing myself in AI. What I saw while reading is that the real revolution was happening outside the big organizations.

## What I saw in the last four weeks

Lauren (@poteto) is on the inside and published, on December 9, a drawing of where the engineer's work is going. At the bottom, in the same block, product engineer and consumer with taste. Her note: anyone builds, so the two mix. Above that, framework author, library maintainer, and language designer. Her note: the engineer moves up to have more impact. In the post, the language you choose is a form of agent harness. https://x.com/poteto/status/2130810986537885779

On the 10th she corrected an easy reading. The agent struggles more on a new project, past the demo level. It demands more from the human to design an architecture where the agent works with less review. A project born before the agent, with patterns, lint, and tests kept by people, tends to be easier. The agent copies the path that already exists. https://x.com/poteto/status/2131171538686931271

In October she published the order in which she comes to trust the agent. First the codebase: architecture, types, invariants, a clear boundary. The agent copies the shortest path, so the easy path has to be the right one. Then lint, tests, and CI. Text, agents.md, and skills stay on what the code cannot enforce, and in a small amount. Human review is what scales the least. The effort goes to the environment where the agent gets it right, not to reading every PR. https://x.com/poteto/status/2111133080526495985

Gergely Orosz published on November 25 the conversation with Katelyn Lesse, from Anthropic, about the rewrite of the Claude API from Python to Rust. In his writeup, her estimate is that the engineers looked closely at about 20% of the generated code. The line: if the work fits in a check, you do not need to look at every line. The team size did not change. It is still a team of about 5 to 8 people, because the system still has an owner and still has on-call. https://x.com/GergelyOrosz/status/2125652569779249416

The ClaudeDevs account published on December 9 the number from inside Claude Code and the apps. From June to October they merged 7 times more changes, and the revert rate fell by two thirds. The text is about how they decide which PR still needs human review, measured against a year of incidents and reverts. https://x.com/ClaudeDevs/status/2130803209757458886 https://claude.dev/blog/our-prs-doubled-every-45-days/

## My move to OpenBot

OpenBot is the management. Each agent has a written role, and the work comes in through a ticket.

On my side there are three. The CEO holds the direction. The CTO owns the repositories and keeps the house in order. The CFO takes care of my personal side, separate from the code.

In a product, the team has five roles.

The lead owns the result. The lead is not the one who opens the PR.

The PM leaves the ticket ready in Linear, with acceptance criteria and a defined PRD.

The dev takes the highest priority ticket in the Todo column, confirms the criteria, and moves it to In Progress. Implements, tests, and opens the PR in T3 Code. When the PR is ready, the task goes to In Review. I get the ticket link, the PR link, and the test results.

QA tests the flow, reproduces the failure, reviews the PR, and checks the automatic verifications. When it is ready to merge, QA says so in the channel. The merge waits for my ok.

Social media takes care of it and publishes on Instagram and on X when the version is live.

## From Grokbot to T3

The topology started on Grokbot. Then it moved to T3. Today management is on OpenBot, and implementation stays on T3 Code.

The dev implements, tests, and opens the PR in T3 Code. OpenBot keeps the queue, each person's role, and what comes back to me.

## Review and merge

The dev fixes verification failures, conflicts, and review comments. If the change touches the screen, it comes with a capture and a video on desktop and on mobile. In October lauren wrote that the agent needs to deliver an artifact easier to review than the whole PR, and that for an interface that artifact is a capture or a video. https://x.com/poteto/status/2109446769759392175 That is what I ask for.

I look at the delivered version. The merge to main is a separate request, after that ok from me. Nobody merges to main on their own.

## A last note

![Comment from ConcerningThirst: an engineer designs software, and is not a code monkey](/posts/reflexao-ide.jpg)

We need to admit that reality changed. Today I see myself much happier, able to create what I might not have prioritized. Care is needed with context switching, for your mind. For the rest, enjoy these days. "What a time to be a coder", from @mjackson. https://x.com/mjackson/status/2131046148227940675
