# Cover letter - Telepatia (via TechTree), Senior Agent Harness Engineer

The TechTree page lists no application questions and no closing date; applying goes through
the Apply button on the posting. Attach `felipe-roque-telepatia-agent-harness-engineer`.
Everything below the line is the letter, ready to paste. The fine-tuning paragraph uses the
real results from github.com/feliperaro/support-router-lora as of 2026-11-28; if that repo
changes, recheck the numbers in it.

---

Dear Telepatia team,

I am applying for the Senior Agent Harness Engineer role. I would rather say up front where
I fit and where I do not, so you can judge quickly.

What I have done in production: I co-build and operate a multi-tenant agent platform for 22
brands, including healthcare. The core is a LangGraph state machine with an intent-classifying
router and up to nine specialists per tenant, each with its own knowledge base and tools,
backed by hybrid retrieval and per-customer memory. The habit I would bring to your harness is
deciding what belongs where: rules that must be exact, such as output format, age gating and
crisis triggers, live in code and tests, not in a prompt.

Evaluation is the part I care most about. I score agents on behavior - tool calls, refusals,
trajectory order, retrieval grounding - rather than wording, gate that in CI, and rehearse
copilot releases on the real model and production image before anyone else sees them. A
recent copilot of mine also tells the user how much of the period they asked about actually
has data, instead of filling the gap. That is the kind of honesty I would want from clinical
decision support.

What I have not done: I have not trained or distilled a model in production, and I have not
built clinical ontologies or knowledge graphs. My fine-tuning experience is postgraduate
coursework (LoRA supervised fine-tuning, RAG over documents).

To close that gap I ran a small experiment on the routing step of my public support-agent
project: a LoRA fine-tune of a 1.5B model on a single 6 GB GPU, scored against a keyword
baseline and two prompted OpenAI models. It reached 96% on validation but only 74% on a hard
set of deliberately ambiguous messages (the keyword baseline got 60%, the large prompted model
97%), and it misrouted four of nine security messages across the two test sets. My conclusion
was that a model this small learned keywords rather than category boundaries, and that I would
not put it in front of security triage. The write-up, with its caveats, is at
github.com/feliperaro/support-router-lora.

I work remotely from Brazil (UTC-3), with full overlap with US business hours, and I use
Claude Code daily for development and review. I would be glad to walk through any of this.

Best regards,
Felipe Ramos Roque
feliperoque.dev@gmail.com | linkedin.com/in/feliperamosroque | github.com/feliperaro
