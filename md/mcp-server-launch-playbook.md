# Launching developer tools: an MCP server launch playbook · Sonam Bala

Source: https://sonambala.com/mcp-server-launch-playbook.html

How I would launch an MCP server or any developer tool: docs first, one job per announcement, a safe first call, and builders in the room.

December 2026 · Playbook

# Launching developer tools: an MCP server launch playbook

Developer tools are the hardest launches I know to market and the easiest to get wrong, because the audience can smell marketing from a long way off. A developer reads your announcement, opens the docs, and decides in about four minutes whether you were telling the truth. Everything in the launch has to survive that.

An MCP server is a good case to think with. Bolna’s MCP server, for example, connects an AI assistant to a Bolna account over the Model Context Protocol, so you can inspect agents, pull transcripts or run a batch campaign from a chat. The docs list more than a hundred tools. That is a lot of capability, and it is precisely the kind of launch where a feature list would bury the point. Here is how I would approach it, drawing on the developer launches I ran at Bolna, mostly Graph Agents, and on what Bolna’s own docs already do well.

## Write the docs before the post

For a developer tool, the documentation is the launch. The announcement only exists to send people there. So I would start with three pages and refuse to write a single social post until they are done: a quickstart that gets someone from nothing to a first working call, a list of what the tool can and cannot do, and a page of honest limits.

Bolna’s MCP docs open with the quickstart and name the clients it works in (Claude, Claude Code, Cursor, Windsurf, Codex, Zed). It is hosted, so there is nothing to install, and the API key travels with each request rather than being stored. Those are three sentences a developer wants answered before they will try anything, and they sit at the top.

## One job per announcement

When we launched Graph Agents, we split it in two, a week apart. The first post explained why the idea should exist: long calls fall apart when every step lives in one prompt, and breaking a call into nodes fixes that. The second, a walkthrough film, showed how to build one. One post cannot do both jobs, and trying usually means doing neither.

An MCP launch has the same two jobs, and maybe a third. Why would you want to run your voice agents from a chat window at all? How do you set it up? And what can you safely let it do? I would give each its own moment.

## Design the safe first call

The most important thing in an MCP launch is not in the marketing at all, but marketing should point straight at it. An assistant that can place calls and spend balance is a powerful thing to hand someone on day one. Bolna’s changelog from August says it plainly: anything that deletes something, spends money or places a call pauses for confirmation first. The version listed in Claude’s connector directory goes further, reading agents and transcripts and editing agents, but not placing calls or spending balance.

That is a launch message in itself. Developers trust a tool more when it tells them where the guard rails are. I would make the first example in every post something read-only and useful, like asking the assistant which of yesterday’s calls dropped in the first ten seconds, before showing anything that acts on the world.

## Show the work, in the developer’s own tools

A screen recording of someone typing into a chat and getting an answer back is not exciting. What is exciting is a workflow that used to take twenty minutes in a dashboard and now takes one sentence. I would film three of those, each under a minute, each in a different client, because developers want to see their own editor.

## Put builders in the room

Bolna’s MCP server also grew through other people’s directories: viaSocket, Composio, Zapier, Activepieces and others list it. That is distribution you don’t pay for, and it happens faster when you give integrators something to work with on launch day.

The same goes for people. At Voc-a-thon we handed out credits at qualification, so teams arrived with something already working. For an MCP launch I would run a small build session in the first week, with credits, with the team on hand to answer questions, and with the best builds reposted by the company account. Developers believe other developers.

## Keep a changelog people read

Developer tools are never launched once. The MCP server grew in August with phone numbers, batches, SIP trunks and sub-accounts, and later in the month with Workflows in beta. Each of those is a small launch. A changelog written in plain sentences, with links to the doc page for each change, does more for adoption than a quarterly campaign.

## The playbook, in order

Docs before posts. A why moment and a how moment, a week apart. Lead with the guard rails and a read-only first example. Short films in the developer’s own tools. Seed the directories and integrators. A build session in week one. Then a changelog that keeps the launch going after the launch.

## Sources

1. [Bolna MCP server](https://www.bolna.ai/docs/build-with-ai/mcp), Bolna docs.
2. [Bolna changelog, August 2026](https://www.bolna.ai/docs/changelog/august-2026.md), Bolna docs.
3. [Bolna connector](https://claude.com/marketplace/connectors/bolna), Claude connector directory.
4. [Graph Agents: where it all started](https://www.bolna.ai/blog/graph-agents-on-bolna), Bolna blog.
5. [Four launches, four ways to tell them](https://sonambala.com/bolna-launch-teardowns.html), sonambala.com.
6. [How to run a voice AI hackathon: the Voc-a-thon playbook](https://sonambala.com/voc-a-thon-playbook.html), sonambala.com.

[All writing](writing.html)
