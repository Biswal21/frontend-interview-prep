# Frontend interview prep

Visual study notes for senior frontend interviews. Each page is a single HTML file with animated SVG diagrams; open it in a browser.

| Page | What's in it |
|---|---|
| [JS_React_Fundamentals.html](JS_React_Fundamentals.html) | Scope, closures, `this`, prototypes, event loop, promises, debounce/throttle, DOM events, types, polyfills, React hooks, stale closures, portals, memo/keys, LLD builds, output puzzles. |
| [Crisil_MicroFrontend_Prep.html](Crisil_MicroFrontend_Prep.html) | Micro-frontends and Webpack Module Federation: integration options, runtime sequence, shared singletons, dynamic remotes, communication, auth, resilience, Q&A. |
| [Frontend_System_Design_PDFs.html](Frontend_System_Design_PDFs.html) | Frontend system design (RADIO framework) summaries: poll widget, carousel, modal, dropdown, photo sharing, email, e-commerce, travel booking, chat, Pinterest, Netflix, rich text editor, Google Docs. |
| [Applied_AI_Fundamentals.html](Applied_AI_Fundamentals.html) | Applied AI for a new joiner: how LLMs work, vocabulary, model selection, prompting, RAG vs fine-tuning, tool use and agents, cost and latency, evals, safety, production checklist, streaming chat UI, interview answers. |
| [mfe-demo/](mfe-demo) | Runnable Module Federation demo: a `shell` host loading a `cart` remote, with an error boundary fallback. |

**View the pages:** enable GitHub Pages for this repo, or clone it and open the HTML files locally.

**Run the demo:**
```sh
cd mfe-demo && npm install
npm run cart    # remote on :3001
npm run shell   # host on :3000
```

The system design page links to course PDFs that aren't in this repo.
