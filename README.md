# Tim Cash · Projects

The homepage has two full-screen sections. Use the project arrows or scroll between [BOT TOWN](https://timcash.github.io/#bottown) and [Portal](https://timcash.github.io/#portal). Opening the homepage or launching the installed app leaves the choice of project to you.

## Portal

[Portal](https://github.com/timcash/portal) connects machines by public key with direct NAT traversal, LAN preference, an auto-merging multiwriter KV store, live folder sync, and a piped JSON Lines agent API. [Download the host CLI](https://github.com/timcash/portal/releases/latest) or [build from source](https://github.com/timcash/portal#build-from-source).

[Watch the Portal overview video](https://timcash.github.io/portal.mp4?v=b3b642ef0725) (generated with Bloodshot via `./portal-dev video`). It walks through public-key pairing, HyperDHT discovery, simultaneous UDP hole punching, automatic LAN shortest path, signed multiwriter causal DAG auto-merging into a `BTreeMap` KV store, 64 KiB block-reusing live folder sync, `portal watch --stdio`, and 10-host cross-OS convergence.

Globe geometry uses [H3](https://h3geo.org/docs/core-library/overview/) and [Natural Earth land via World Atlas](https://github.com/topojson/world-atlas).

## BOT TOWN

[Play BOT TOWN](https://timcash.github.io/play.html) in a browser with WebGL 2 and WebAssembly. The AI starts the campaign. Move with WASD, a controller or the touch stick to take control. Press G or use the fullscreen button. Press P to pause and see controls, M to toggle sound. Your pilot is saved in this browser.

[Send feedback](https://github.com/timcash/bottown/issues) · [Download the desktop game](https://github.com/timcash/bottown/releases/latest) · [Third-party notices](bottown/notices.txt)

[Explore Math Atlas](https://timcash.github.io/math-atlas/), the former homepage, or visit [the project index](https://timcash.github.io/projects.html).

## Links

- GitHub: https://github.com/timcash
- LinkedIn: https://www.linkedin.com/in/timmikecash/
- Project index: https://timcash.github.io/projects.html

## Projects

### math-atlas

Explore the mathematics behind a welding simulation in a native Mac app written in Blood.
[Watch the run](https://timcash.github.io/math-atlas/) · [Public repository](https://github.com/timcash/math-atlas) · [Model checks](https://github.com/timcash/math-atlas/blob/main/VALIDATION.md)

### cad-pga

- Use: Projective Geometric Algebra demos and notes.
- Status: Public GitHub Pages site.
- Practical notes: Best example of the docs-plus-demo pattern. It also includes the local Codex bridge and Cloudflare tunnel work.
- Links: [repo](https://github.com/timcash/cad-pga), [live](https://timcash.github.io/cad-pga/), [codex](https://timcash.github.io/cad-pga/codex/), [legion](https://timcash.github.io/cad-pga/legion/)

### linker

- Use: WebGPU DAG editor and browser product prototype.
- Status: Public GitHub Pages site.
- Practical notes: Most product-focused repo in the group. It keeps browser UI, auth routes, task routes, and local bridge ideas together.
- Links: [repo](https://github.com/timcash/linker), [live](https://timcash.github.io/linker/), [auth](https://timcash.github.io/linker/auth/), [tasks](https://timcash.github.io/linker/tasks/)

### gmail-agent

- Use: Local Gmail daemon and mailbox task system.
- Status: Local-first service.
- Practical notes: Handles Gmail OAuth, inbox triage, and mailbox-backed task processing.
- Links: [repo](https://github.com/timcash/gmail-agent)

### dialtone

- Use: Runtime and orchestration repo.
- Status: Local infrastructure repo.
- Practical notes: Holds local launch scripts, plugin management, host setup, and Cloudflare tunnel control.
- Links: [repo](https://github.com/timcash/dialtone)

### guitar-tabs

- Use: Music tools and early GitHub Pages experiments.
- Status: Public GitHub Pages root.
- Practical notes: Older prototype repo that helped shape the later multipage publishing pattern.
- Links: [repo](https://github.com/timcash/guitar-tabs), [live](https://timcash.github.io/guitar-tabs/)

### web-code

- Use: Local-only web coding utilities.
- Status: Local-only repo.
- Practical notes: Small trusted tools for fast experiments and local workflows.
- Links: [repo](https://github.com/timcash/web-code)

### test-repo

- Use: Sandbox repo for quick checks.
- Status: Local scratch repo.
- Practical notes: Used for testing repo setup, workflow changes, and small experiments.
