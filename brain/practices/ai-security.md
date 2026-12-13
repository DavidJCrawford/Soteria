---
type: Practice
title: AI security
description: How to secure LLM applications and agentic AI in 2026, covering the OWASP lists, prompt injection and the lethal trifecta, MCP and tool security, NIST and MITRE references, Five Eyes guidance, and practical controls for a team using coding agents.
resource: https://genai.owasp.org/
tags: [ai, llm, agentic-ai, prompt-injection, mcp, owasp, nist, governance]
sources:
  - id: owasp-llm-2025
    resource: https://genai.owasp.org/llm-top-10/
    title: OWASP Top 10 for LLM Applications 2025
    author: org:owasp
    last_modified: "2025-03-12T00:00:00Z"
  - id: owasp-agentic-2026
    resource: https://genai.owasp.org/resource/owasp-top-10-for-agentic-applications-for-2026/
    title: OWASP Top 10 for Agentic Applications for 2026
    author: org:owasp
    last_modified: "2025-12-09T00:00:00Z"
  - id: owasp-agentic-list
    resource: https://genai.owasp.org/download/52117/?tmstv=1765059207
    title: OWASP Top 10 for Agentic Applications for 2026 (PDF, table of contents ASI01-ASI10)
    author: org:owasp
    last_modified: "2025-12-09T00:00:00Z"
  - id: willison-trifecta
    resource: https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/
    title: The lethal trifecta for AI agents
    author: person:simon-willison
    last_modified: "2025-06-16T00:00:00Z"
  - id: mcp-versioning
    resource: https://modelcontextprotocol.io/specification/versioning
    title: Model Context Protocol - Versioning
    author: org:model-context-protocol
  - id: mcp-auth
    resource: https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization
    title: Model Context Protocol specification 2026-07-28 - Authorization
    author: org:model-context-protocol
    last_modified: "2026-07-28T00:00:00Z"
  - id: nist-ai-rmf
    resource: https://www.nist.gov/itl/ai-risk-management-framework
    title: NIST AI Risk Management Framework (AI RMF 1.0 and Generative AI Profile, NIST AI 600-1)
    author: org:nist
  - id: nist-ai-100-2
    resource: https://csrc.nist.gov/pubs/ai/100/2/e2025/final
    title: "NIST AI 100-2 E2025: Adversarial Machine Learning - A Taxonomy and Terminology of Attacks and Mitigations"
    author: org:nist
    last_modified: "2025-03-24T00:00:00Z"
  - id: mitre-atlas
    resource: https://atlas.mitre.org/
    title: MITRE ATLAS
    author: org:mitre
  - id: ncsc-engaging-ai
    resource: https://www.ncsc.govt.nz/protect-your-organisation/engaging-with-artificial-intelligence/
    title: Engaging with artificial intelligence
    author: org:ncsc-nz
    last_modified: "2024-01-24T00:00:00Z"
  - id: ncsc-deploying-ai
    resource: https://www.ncsc.govt.nz/protect-your-organisation/deploying-ai-systems-securely/
    title: Deploying AI systems securely
    author: org:ncsc-nz
    last_modified: "2024-04-16T00:00:00Z"
  - id: ncsc-ai-data
    resource: https://www.ncsc.govt.nz/protect-your-organisation/ai-data-security/
    title: AI data security
    author: org:ncsc-nz
    last_modified: "2025-05-23T00:00:00Z"
  - id: ai-in-ot
    resource: https://www.ncsc.govt.nz/protect-your-organisation/principles-for-the-secure-integration-of-ai-in-ot/
    title: Principles for the secure integration of artificial intelligence in operational technology
    author: org:ncsc-nz
    last_modified: "2025-12-03T00:00:00Z"
  - id: ai-in-ot-asd
    resource: https://www.cyber.gov.au/sites/default/files/2025-12/principles-for-the-secure-integration-of-artificial-intelligence-in-operational-technology.pdf
    title: Principles for the secure integration of AI in OT (ASD-hosted PDF)
    author: org:asd-acsc
    last_modified: "2025-12-03T00:00:00Z"
  - id: ncsc-agentic
    resource: https://www.ncsc.govt.nz/protect-your-organisation/careful-adoption-of-agentic-ai-services/
    title: Careful adoption of agentic AI services
    author: org:ncsc-nz
    last_modified: "2026-05-01T00:00:00Z"
  - id: ncsc-aiml-supply
    resource: https://www.ncsc.govt.nz/protect-your-organisation/artificial-intelligence-and-machine-learning-supply-chain-risks-and-mitigations/
    title: Artificial intelligence and machine learning - supply chain risks and mitigations
    author: org:ncsc-nz
    last_modified: "2026-03-06T00:00:00Z"
  - id: ncsc-frontier
    resource: https://www.ncsc.govt.nz/protect-your-organisation/cyber-readiness-in-the-frontier-ai-era/
    title: Cyber readiness in the frontier AI era
    author: org:ncsc-nz
    last_modified: "2026-06-04T00:00:00Z"
  - id: ncsc-ctr-2026
    resource: https://www.ncsc.govt.nz/insights-and-research/cyber-threat-reports/cyber-threat-report-2026/key-judgements-for-2/
    title: NCSC Cyber Threat Report 2026 - key judgements
    author: org:ncsc-nz
  - id: eu-ai-act-timeline
    resource: https://artificialintelligenceact.eu/implementation-timeline/
    title: EU AI Act implementation timeline (tracker, updated 31 August 2026)
    author: org:future-of-life-institute
    last_modified: "2026-08-31T00:00:00Z"
  - id: eu-ai-omnibus
    resource: https://natlawreview.com/article/eu-digital-omnibus-ai-enters-force
    title: "EU Digital Omnibus on AI enters into force (K&L Gates, on Regulation (EU) 2026/1744)"
    author: org:kl-gates
    last_modified: "2026-07-31T00:00:00Z"
  - id: ism-ai
    resource: https://github.com/AustralianCyberSecurityCentre/ism-oscal/releases/tag/v2026.09.4
    title: Information Security Manual, September 2026 (ASD's OSCAL catalog and PDF, GitHub mirror of cyber.gov.au/ism/oscal)
    author: org:asd-acsc
    last_modified: "2026-09-03T00:00:00Z"
  - id: asd-agentic
    resource: https://www.cyber.gov.au/business-government/secure-design/artificial-intelligence/careful-adoption-of-agentic-ai-services
    title: Careful adoption of agentic AI services (ASD's ACSC page)
    author: org:asd-acsc
    last_modified: "2026-05-01T00:00:00Z"
  - id: asd-harnesses
    resource: https://www.cyber.gov.au/business-government/secure-design/artificial-intelligence/agentic-ai-harnesses
    title: Agentic AI harnesses - the layer above the model
    author: org:asd-acsc
    last_modified: "2026-09-11T00:00:00Z"
  - id: asd-ai-defence
    resource: https://www.cyber.gov.au/business-government/secure-design/artificial-intelligence/opportunities-for-ai-in-cyber-defence
    title: Opportunities for AI in cyber defence
    author: org:asd-acsc
    last_modified: "2026-08-12T00:00:00Z"
  - id: iso-42001
    resource: https://www.iso.org/standard/42001
    title: "ISO/IEC 42001:2023 Artificial intelligence - Management system"
    author: org:iso
  - id: nz-ai-framework
    resource: https://standards.digital.govt.nz/nz/generative-ai-guidance-gcdo/public-service-ai-framework/2025/en/
    title: Public Service AI Framework (GCDO, version 2025)
    author: org:dia-gcdo
    last_modified: "2025-01-29T00:00:00Z"
  - id: au-ai-policy
    resource: https://www.digital.gov.au/ai/ai-in-government-policy
    title: Policy for the responsible use of AI in government (v2.0)
    author: org:dta
  - id: dta-ai-release
    resource: https://www.dta.gov.au/media-releases/ai-policy-overhauled-new-impact-assessment-tool-and-procurement-guidance
    title: AI Policy overhauled with new impact assessment tool and procurement guidance (DTA media release, read via the Wayback Machine)
    author: org:dta
    last_modified: "2025-12-02T00:00:00Z"
  - id: owasp-genai-redteam
    resource: https://genai.owasp.org/
    title: OWASP GenAI Security Project (red teaming and testing resources)
    author: org:owasp
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-13T00:00:00Z" }
status: stable
stale_after: "2027-04-10T00:00:00Z"
lesson:
  level: practitioner
  time: 60 min
  objectives:
    - Name the OWASP LLM Top 10 (2025) and Agentic Top 10 (for 2026) risks and say which list applies to a given AI feature.
    - Spot the lethal trifecta in an agent setup and choose which leg to remove.
    - Set up sandbox, egress, secrets and permission controls for a coding agent you run.
    - Review an MCP server for tool poisoning, over-broad tokens and token passthrough before approving it.
  practice:
    - "Audit the coding agent you use on your own laptop: list its private data, untrusted inputs and outbound channels, then remove one leg (for example, run it in a devcontainer with default-deny egress)."
    - Build an inventory of every AI tool and MCP server you personally use, with what data each can reach and what token it holds.
    - "Write a one-page threat model for an AI feature you own or would build, using the OWASP lists and the trifecta as prompts."
  check:
    - What are the three legs of the lethal trifecta, and what is the practical rule for any agent?
    - Why is a system prompt saying "never reveal secrets" not a control?
    - What does the MCP authorisation spec say about passing a client's token through to upstream APIs?
  next: ["/practices/threat-modelling.md", "/frameworks/owasp.md", "/practices/logging-and-detection.md"]
---

# Summary

AI security has two halves:

1. **Securing AI systems** you build or run: models, prompts, retrieval data, tools, agents.
2. **Using AI safely** as an organisation: what staff paste into chatbots, what coding agents can touch, what suppliers do with your data.

The core problem has not changed since 2023. An LLM cannot reliably tell instructions from data, so anything it reads can steer it. In 2026 the stakes are higher because agents now act: they run shell commands, call APIs, merge code and send messages. The risk moved from "the bot said something wrong" to "the bot did something wrong with my credentials".

NCSC NZ's 2026 threat report puts AI first among its key judgements, saying it is "rapidly reshaping the cyber landscape".[^ncsc-ctr-2026]

# Key references

| Reference | What it is | Date |
| --- | --- | --- |
| OWASP Top 10 for LLM Applications | The ten most critical LLM app risks | 2025 edition[^owasp-llm-2025] |
| OWASP Top 10 for Agentic Applications | Risks specific to agents (ASI01–ASI10) | Released 9 Dec 2025, labelled "for 2026"[^owasp-agentic-2026] |
| NIST AI RMF 1.0 | Govern, Map, Measure, Manage. Voluntary risk framework | Jan 2023; NIST says it "is being revised" under the White House AI Action Plan, no date given. A concept note for a critical-infrastructure profile followed on 7 Apr 2026[^nist-ai-rmf] |
| NIST AI 600-1 | Generative AI Profile of the AI RMF | 26 Jul 2024[^nist-ai-rmf] |
| NIST AI 100-2 E2025 | Taxonomy of adversarial ML attacks (evasion, poisoning, privacy, prompt injection, misuse) | Mar 2025[^nist-ai-100-2] |
| MITRE ATLAS | ATT&CK-style knowledge base of adversary tactics against AI systems | Living[^mitre-atlas] |
| ISO/IEC 42001:2023 | Certifiable AI management system standard (the ISO 27001 of AI) | Dec 2023[^iso-42001] |
| MCP specification | Protocol for connecting agents to tools; includes an OAuth-based authorisation spec | Current revision 2026-07-28[^mcp-versioning] |
| ASD ISM | Australian Government control set; now has AI and agentic-AI controls (see below) | September 2026 release[^ism-ai] |

The OWASP projects now sit under the **OWASP GenAI Security Project** at genai.owasp.org.

## OWASP LLM Top 10 (2025)

LLM01 Prompt Injection · LLM02 Sensitive Information Disclosure · LLM03 Supply Chain · LLM04 Data and Model Poisoning · LLM05 Improper Output Handling · LLM06 Excessive Agency · LLM07 System Prompt Leakage · LLM08 Vector and Embedding Weaknesses · LLM09 Misinformation · LLM10 Unbounded Consumption.[^owasp-llm-2025]

## OWASP Agentic Top 10 (for 2026)

The agentic list covers agents that plan, use tools, keep memory and talk to other agents:[^owasp-agentic-2026][^owasp-agentic-list]

ASI01 Agent Goal Hijack · ASI02 Tool Misuse and Exploitation · ASI03 Identity and Privilege Abuse · ASI04 Agentic Supply Chain Vulnerabilities · ASI05 Unexpected Code Execution (RCE) · ASI06 Memory and Context Poisoning · ASI07 Insecure Inter-Agent Communication · ASI08 Cascading Failures · ASI09 Human-Agent Trust Exploitation · ASI10 Rogue Agents.

Titles as given in the OWASP PDF released 9 December 2025.

Use both lists: the LLM list for the model-facing app, the agentic list for anything with tools.

# Prompt injection and the lethal trifecta

- **Direct injection**: the user types something that overrides your instructions ("ignore previous instructions...").
- **Indirect injection**: the instructions hide in content the model reads: a web page, an email, a PDF, a GitHub issue, a code comment, a tool description, a retrieved document. This is the dangerous one for agents because the attacker never talks to your system directly.

There is no reliable fix inside the model. NIST says current mitigations lack robust assurances.[^nist-ai-100-2] So design as if injection will succeed.

**The lethal trifecta** (Simon Willison, June 2025): an agent that has all three of these can be tricked into leaking your data:[^willison-trifecta]

1. Access to private data
2. Exposure to untrusted content
3. A way to communicate externally

The practical rule: **for any agent, remove at least one leg.** For example, a coding agent that reads public issues and has repo secrets must not have open network egress.

# MCP and tool security

The Model Context Protocol is now the common way to plug tools into agents. Each MCP server is code you are trusting with your agent's authority.

Risks:

- **Tool poisoning**: malicious instructions inside a tool's name, description or output. The model reads them as context.
- **Rug pulls**: a server changes its tool definitions after you approved it.
- **Over-broad tokens**: one MCP server holds a token that can do everything in Jira, GitHub or M365.
- **Confused deputy and token passthrough**: an MCP server forwards the user's token to another API.
- **Local stdio servers**: run with your user's full permissions on your laptop.

What the spec requires for HTTP-based servers (revision 2026-07-28):[^mcp-auth]

- OAuth 2.1 with PKCE. MCP servers act as OAuth resource servers and must publish Protected Resource Metadata (RFC 9728).
- Clients must send a `resource` indicator (RFC 8707) so tokens are bound to one MCP server. Servers must reject tokens not issued for them, and **must not pass through** the client's token to upstream APIs.
- Clients should request only the scopes they need and step up when challenged.
- Client ID Metadata Documents are now the preferred registration method; Dynamic Client Registration is deprecated but kept for compatibility.
- Authorisation is optional overall, and stdio servers take credentials from the environment instead. That is where most of the real-world risk sits.

# What good looks like in 2026

- An **inventory** of AI use: models, AI features in products, SaaS with AI features, agents and their MCP servers, and who owns each.
- An **AI acceptable-use rule** that says which tools are approved and what data can go into them (by classification).
- **Threat models** for every AI feature, using the OWASP lists and the trifecta as prompts. See [Threat modelling](/practices/threat-modelling.md).
- Agents run with **their own identities**, least privilege, short-lived credentials and full logging of tool calls.
- **Human approval** for irreversible or high-impact actions (deploy, delete, send, pay, change access).
- Model output treated as **untrusted input** to downstream systems (escape it, validate it, never `eval` it).
- **Red-teaming** of AI features before release, repeated when the model or prompt changes.
- Governance aligned to **NIST AI RMF** or **ISO/IEC 42001**, so customers' questionnaires have somewhere to land.

# How to do it: controls for a team using coding agents

| Area | Control |
| --- | --- |
| Sandbox | Run agents in containers, devcontainers or VMs, not on a laptop with your SSO session. No access to production. |
| Network | Default-deny egress. Allowlist package registries and the model API. This removes the third leg of the trifecta. |
| Secrets | No long-lived secrets in the agent's environment or repo. Use short-lived, scoped tokens. Run secret scanning on every commit. |
| Permissions | Use the agent's permission modes. Auto-approve reads; require approval for shell, network, git push and file deletion outside the workspace. |
| MCP | Approved list of MCP servers, pinned versions, reviewed tool descriptions. Prefer remote servers with OAuth scopes over local stdio servers with broad tokens. |
| Untrusted content | Treat issues, PR comments, web pages, dependency READMEs and logs as hostile. Don't let an agent that reads them also hold write access to main. |
| Code review | Agent-written code gets the same review and CI gates as human code: SAST, dependency scanning, tests. Branch protection stays on. |
| Dependencies | Watch for hallucinated or typosquatted packages ("slopsquatting"). Pin and verify. See [Secure software development](/frameworks/secure-software-development.md). |
| Logging | Keep transcripts and tool-call logs. Ship them to the same place as other security logs. See [Logging and detection](/practices/logging-and-detection.md). |
| Brain/context files | Repo instruction files (CLAUDE.md, AGENTS.md) are code. Review changes to them like code, because they steer every agent run. |

# Common failure modes

- Giving an agent a human's full credentials "just to get it working".
- Installing MCP servers from a random GitHub repo with no review.
- Relying on a system prompt saying "never reveal secrets" as a control.
- Rendering model output as HTML or markdown with images, which lets injected content exfiltrate data via image URLs.
- RAG over documents with no access control, so the chatbot shows users data they could not open themselves.
- No logging of what the agent did, so incident response is guesswork.
- Treating AI governance as a policy document with no inventory behind it.

# What ASD recommends

ASD's ACSC has co-sealed a run of Five Eyes AI publications. NCSC NZ co-sealed all of the following, so they double as NZ guidance:

| Publication | Date | Focus |
| --- | --- | --- |
| Engaging with artificial intelligence | Jan 2024[^ncsc-engaging-ai] | Using AI systems securely (not building them); self-hosted and third-party |
| Deploying AI systems securely | Apr 2024[^ncsc-deploying-ai] | Running externally developed models on premises or in private cloud; layered defences |
| AI data security | May 2025[^ncsc-ai-data] | Protecting data across development, testing and operation; data supply chain, poisoning, drift |
| AI and ML supply chain risks and mitigations | Mar 2026[^ncsc-aiml-supply] | Five components: data, models, software, infrastructure and hardware, third-party services |
| Careful adoption of agentic AI services | 1 May 2026[^ncsc-agentic][^asd-agentic] | LLM-based agents: threats, behaviour risks, integrations. Co-authored by ASD, CISA, NSA, Cyber Centre, NCSC NZ, NCSC UK |
| Principles for the secure integration of AI in OT | 3 Dec 2025[^ai-in-ot] | Four principles for critical infrastructure. Led by CISA and ASD's ACSC[^ai-in-ot-asd] |

The four OT principles are: understand AI; consider AI use in the OT domain (is there a real business case, what about vendor roles); establish AI governance and assurance; and embed safety and security, including AI in incident response plans.[^ai-in-ot]

*Careful adoption of agentic AI services* groups agentic risks into five kinds: privilege, design and configuration, behaviour, structural (tools, orchestration, third-party components, rogue agents) and accountability. Its recommendations run across design, development, deployment and operation. Examples: least privilege with just-in-time credentials for high-impact actions; no autonomous high-impact actions without prior human approval; quarantine any agent request to delete logs until a human approves it; treat tool descriptions and responses as untrusted and write tool descriptions without persuasive language; isolate agents with no write access to their own logs; and include agentic behaviour in penetration tests and red teaming.[^asd-agentic]

Two more ASD-led publications followed in 2026:

- *Opportunities for AI in cyber defence* (27 May 2026, updated 12 August 2026), co-sealed by Canada's Cyber Centre, NCSC NZ and NCSC UK. It covers using AI for detection, code review and red-team attack-path analysis, and warns that finding vulnerabilities is useless without the context to prioritise and fix them.[^asd-ai-defence]
- *Agentic AI harnesses: the layer above the model* (11 September 2026). It argues that most agentic risk sits in the harness (the tool registry, permission system, execution environment, connectors including MCP, memory and audit) rather than the model, and that "no harness is inherently secure".[^asd-harnesses]

**ISM AI controls (September 2026).** The ISM now has a run of AI controls:[^ism-ai]

| Area | Controls |
| --- | --- |
| Governance | A board-level principle (GOV-08) that AI is "secure, controllable, human-supervised"; ISM-2074, a general-purpose AI usage policy |
| Agents as identities | ISM-2133, a unique identity for each AI agent; ISM-2134 and ISM-2135, an AI agent register listing each agent's owner, purpose, identities, credentials, tools, permissions and data access |
| Hardening AI apps | ISM-2112, no direct access to external public data for AI apps processing classified data; ISM-2113, human approval before sensitive or high-impact actions; ISM-2114, behaviour baselines monitored for deviation |
| Building AI apps | Model and training-data integrity (ISM-2086 to 2088), non-executable model formats (ISM-2072), rate and resource limits (ISM-2089 to 2091), fine-grained access control (ISM-2092, 2093), prompt-injection evaluation (ISM-1924), output filtering (ISM-2094) |
| Agentic apps | ISM-2156, minimum tools and permissions; ISM-2157, tool calls limited by both the user's and the agent's task-scoped permissions; ISM-2158, external content stays untrusted and cannot override instructions, permissions or approvals; ISM-2159, central logging of every tool call, external request and output |
| AI for defence | ISM-2117, ISM-2119 and ISM-2122: use suitable AI models to augment detection, vulnerability assessments and penetration tests, and software security testing |

The PSPF 2025 release also added AI material (see [PSPF](/australia/pspf.md)).

**Australian Government policy.** The Digital Transformation Agency's *Policy for the responsible use of AI in government* version 2.0 took effect on Monday 15 December 2025. It keeps the earlier policy's accountability and transparency requirements (accountable officials and a published AI transparency statement) and adds: a strategic position on AI adoption communicated to staff, an accountable officer for each use case, an internal register of use cases, and a mandatory AI impact assessment for use cases.[^au-ai-policy][^dta-ai-release]

The policy binds agencies, not suppliers. Suppliers feel it through procurement: the DTA released *Guidance on AI procurement in government* and an AI procurement checklist alongside v2.0, and says agencies can use the impact assessment tool for procurements where suppliers use AI to deliver goods and services.[^dta-ai-release] Expect agency buyers to ask for what their impact assessment needs: what the AI does, what data it touches, and who is accountable.

# What NCSC NZ recommends

- All the joint publications above.
- *Cyber readiness in the frontier AI era* (4 June 2026), adapted from an Australian PSPF policy advisory: agencies don't need the newest frontier models to stay safe; apply good hygiene consistently, confirm NZISM and PSR compliance, make executives accountable for frontier-AI cyber risk, and fix material gaps that AI-enabled attackers could exploit.[^ncsc-frontier]

**NZ Government policy.** The GCDO's *Public Service AI Framework* (version 2025, published 29 January 2025) applies to all forms of AI used in NZ public services. It is explicitly not binding: agencies are "encouraged to align" with it. It sets five principles (inclusive and sustainable development; human-centred values; transparency and explainability; safety and security; accountability) and six pillars for the GCDO's work programme (governance, guardrails, capability, innovation, social licence, global voice). The safety and security principle treats security as a core business requirement, points to NCSC secure-by-design guidance, and asks agencies to involve security staff in procuring and assuring AI tools.[^nz-ai-framework] No 2026 revision of the framework was found; the GCDO's separate responsible-GenAI guidance continues alongside it.

# Regulation to watch

**EU AI Act** (relevant to anyone selling AI features into the EU):[^eu-ai-act-timeline]

| Date | What applies |
| --- | --- |
| 1 Aug 2024 | Entry into force |
| 2 Feb 2025 | Prohibited practices; AI literacy duty |
| 2 Aug 2025 | General-purpose AI model obligations |
| 2 Aug 2026 | Most remaining provisions |
| 2 Dec 2027 | High-risk systems in Annex III (e.g. biometrics, critical infrastructure) |
| 2 Aug 2028 | High-risk systems in Annex I (AI in regulated products) |

The high-risk dates moved later than the original 2 August 2026 and 2027 dates. The change was made by the AI Omnibus, Regulation (EU) 2026/1744, published in the Official Journal on 24 July 2026 and in force from 27 July 2026. It moved stand-alone Annex III systems to 2 December 2027 and AI embedded in regulated products to 2 August 2028. Transparency duties and the AI Office's powers over general-purpose AI providers still applied from 2 August 2026.[^eu-ai-omnibus][^eu-ai-act-timeline] (EUR-Lex blocks automated reading, so this comes from law-firm reporting and the tracker.)

Neither NZ nor Australia has an AI-specific law as of this writing. Both lean on existing law (privacy, consumer, sector regulation) plus government-use policy.

# What a pen tester checks

AI red teaming is a fast-moving specialism; the OWASP GenAI Security Project publishes testing resources.[^owasp-genai-redteam] At methodology level:

- **Prompt injection, direct and indirect:** can instructions planted in a document, web page, ticket or tool output change what the app or agent does? Indirect injection matters most for agents.
- **The trifecta test:** map each agent's private data, untrusted inputs and outbound channels. If all three exist, try to get data out through a rendered image URL, a link, an outbound request or a write to a shared location.
- **Excessive agency:** what tools and scopes does the agent hold, and can it be talked into calling them with attacker-chosen parameters? Are human approvals enforced in code or only in the prompt?
- **Output handling:** is model output rendered as HTML or markdown, passed to a shell, SQL or `eval`? Treat it like any other untrusted input in a [web app test](/offensive-security/web-app-pentesting.md).
- **RAG access control:** can a low-privilege user get the assistant to show documents they couldn't open directly?
- **MCP servers:** token scopes, token passthrough, unauthenticated HTTP servers, and tool descriptions that change after approval.

This bundle's own [agentic pen-testing agent](/offensive-security/agentic-pentest-agent.md) design applies the same controls to the tester's tooling.

# Relevance to physical security products

- AI features in physical-security products (alarm triage, natural-language search, anomaly detection), put a model next to physical actions such as unlocking doors. Keep the model advisory and the action behind normal authorisation. Expect critical-infrastructure customers to quote the AI-in-OT principles.
- A product team using coding agents with repo write access is a high-value target; the coding-agent controls above apply.

# Related

- [OWASP](/frameworks/owasp.md)
- [MITRE ATT&CK](/frameworks/mitre-attack.md)
- [Threat modelling](/practices/threat-modelling.md)
- [Secure by design](/practices/secure-by-design.md)
- [Product security](/practices/product-security.md)
- [Secure software development](/frameworks/secure-software-development.md)
- [Third-party risk](/practices/third-party-risk.md)
- [Identity and MFA](/practices/identity-and-mfa.md)
- [Logging and detection](/practices/logging-and-detection.md)
- [IEC 62443](/frameworks/iec-62443.md)
- [Zero trust](/frameworks/zero-trust.md)
- [Security awareness and culture](/practices/security-awareness-and-culture.md)
- [NZISM](/new-zealand/nzism.md) · [ISM](/australia/ism.md) · [Privacy Act 2020](/new-zealand/privacy-act-2020.md)

# Open questions

- Is there an agreed way to certify an MCP server or agent (e.g. ISO 42001 scope, IRAP assessment of AI services)? No scheme was found as at October 2026. The nearest things are the ISM's agent identity and register controls (ISM-2133 to 2135), which an IRAP assessor would test, and ISO/IEC 42001 certification of the organisation rather than the agent.

[^owasp-llm-2025]: OWASP Top 10 for LLM Applications 2025
[^owasp-agentic-2026]: OWASP Top 10 for Agentic Applications for 2026
[^willison-trifecta]: The lethal trifecta for AI agents
[^mcp-versioning]: Model Context Protocol - Versioning
[^mcp-auth]: Model Context Protocol specification 2026-07-28 - Authorization
[^nist-ai-rmf]: NIST AI Risk Management Framework
[^nist-ai-100-2]: NIST AI 100-2 E2025
[^mitre-atlas]: MITRE ATLAS
[^ncsc-engaging-ai]: Engaging with artificial intelligence
[^ncsc-deploying-ai]: Deploying AI systems securely
[^ncsc-ai-data]: AI data security
[^ai-in-ot]: Principles for the secure integration of AI in OT (NCSC NZ page)
[^ai-in-ot-asd]: Principles for the secure integration of AI in OT (ASD-hosted PDF)
[^ncsc-agentic]: Careful adoption of agentic AI services
[^ncsc-aiml-supply]: AI and ML supply chain risks and mitigations
[^ncsc-frontier]: Cyber readiness in the frontier AI era
[^ncsc-ctr-2026]: NCSC Cyber Threat Report 2026 - key judgements
[^eu-ai-act-timeline]: EU AI Act implementation timeline
[^iso-42001]: ISO/IEC 42001:2023
[^nz-ai-framework]: GCDO, Public Service AI Framework (version 2025)
[^au-ai-policy]: DTA, Policy for the responsible use of AI in government (v2.0)
[^dta-ai-release]: DTA, AI Policy overhauled with new impact assessment tool and procurement guidance (2 December 2025)
[^owasp-agentic-list]: OWASP, Top 10 for Agentic Applications for 2026 (PDF)
[^ism-ai]: ASD, Information Security Manual (September 2026), via the ism-oscal GitHub mirror
[^asd-agentic]: ASD's ACSC, Careful adoption of agentic AI services (1 May 2026)
[^asd-harnesses]: ASD's ACSC, Agentic AI harnesses (11 September 2026)
[^asd-ai-defence]: ASD's ACSC, Opportunities for AI in cyber defence (27 May 2026)
[^eu-ai-omnibus]: K&L Gates (National Law Review), EU Digital Omnibus on AI enters into force (31 July 2026)
[^owasp-genai-redteam]: OWASP GenAI Security Project
