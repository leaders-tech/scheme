# Schemes

Schemes is a teaching app for learning simple logic schemes. It has a frontend (the part users see in a browser) and a backend (the server that stores data).

**What is inside:**

- **Frontend** — React app with TypeScript, built with Vite, styled with Tailwind CSS.
- **Backend** — Python web server using aiohttp, stores data in a SQLite file.
- **Tests** — automated checks that verify the app works correctly.

---

## Words you will see in this guide

| Word | What it means |
|------|---------------|
| **terminal** | A text window where you type commands. On Mac it is called Terminal, on Windows it is called Command Prompt or PowerShell. |
| **git** | A tool that downloads and tracks code. Every command starts with `git`. |
| **npm** | Node Package Manager — downloads JavaScript libraries that the frontend needs. |
| **uv** | A tool that downloads Python libraries that the backend needs. |
| **make** | A shortcut tool. `make setup` is just a shorter way to run several commands at once. |
| **uv run** | Runs a Python command inside the project's own Python environment. |
| **localhost** | Your own computer. `http://localhost:5173` means "open port 5173 on my own machine". |

---

## Project folders

```
schemes/
├── backend/        ← Python server code
│   └── db/         ← Database (SQLite) code
└── frontend/       ← React app code
```

---

## Before you start — check your tools

Do this once on a new machine before cloning anything.

### Check uv (Python package manager)

```bash
uv -V
```

If you get "command not found", install it:

```bash
curl -LsSf https://astral.sh/uv/install.sh | sh
```

Then install a fresh Python:

```bash
uv python install 3.14
```

### Check npm (JavaScript package manager)

```bash
npm -v
```

If you get "command not found", install Node.js via nvm:

```bash
# Install nvm:
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.4/install.sh | bash
# Load nvm without restarting the terminal:
. "$HOME/.nvm/nvm.sh"
# Install Node.js:
nvm install 24
```

### Check Rust (for the Schemio interpreter)

```bash
cargo -V
```

If you get "command not found", install Rust with [rustup](https://rustup.rs/), then open a new terminal.

### Use Schemio in Ejudge

The repository includes ready-to-copy Ejudge templates for the Schemio command-line interpreter. They install the Linux binary at `/opt/ejudge/schemio`, add the `.sch` language, and let Ejudge generate its own configuration files. Schemio programs may use `#` comments, including Ejudge's generated `#!` line. Follow the complete [Ejudge installation guide](schemio/README.md#use-schemio-in-ejudge).

### Embed a Schemio playground in a course page

After its first npm release, install the lazy-loaded `<schemio-playground>` web component in a TypeScript or JavaScript application with `pnpm add @leaders-tech/schemio-playground`, then import it once. It includes the editor, live input/output debugger, diagnostics, and browser-local saving. The published package guide is in [frontend/README.md](frontend/README.md); the [embed guide](schemio/README.md#embed-a-playground-on-a-course-page) also covers direct installation from GitHub.

---

## First-time setup

Do this once when you first clone the project.

### Step 1 — Download the project

Open a terminal and run:

```bash
git clone https://github.com/leaders-tech/schemes.git schemes
cd schemes
```

`git clone` copies the project to your computer. `cd schemes` moves into that folder.

### Step 2 — Install everything

The easiest way (one command does it all):

```bash
make setup
```

That is it. `make setup` installs Python libraries, installs JavaScript libraries, installs browser drivers for tests, and creates the `.env` config files.

<details>
<summary>What does make setup do exactly? (click to expand)</summary>

If you are curious, it runs these steps one by one:

```bash
uv sync --all-groups       # installs Python libraries
cd frontend
npm install                # installs JavaScript libraries
npx playwright install     # installs browsers for end-to-end tests
cp .env.example .env.development.local
cd ..
cp .env.example .env
```

You do not need to run these yourself — `make setup` does it for you.
</details>

---

## Running the app in development

You need **two terminals** open at the same time — one for the backend, one for the frontend.

### Terminal 1 — start the backend (Python server)

```bash
make back
```

The backend will be available at `http://localhost:8000`.

> **With auto-reload:** `make back` already watches for file changes. If you want to run it without auto-reload, use `uv run python -m backend.main`.

### Terminal 2 — start the frontend (React app)

```bash
make front
```

The frontend will be available at `http://localhost:5173`.

Open `http://localhost:5173` in your browser to see the app.

### Share the app on the same Wi-Fi

If you want to test the app from another phone, tablet, or laptop on the same Wi-Fi, use the LAN commands instead of the normal localhost commands.

In one terminal:

```bash
make back-lan
```

In another terminal:

```bash
make front-lan
```

To open the correct Wi-Fi URL on this Mac:

```bash
make open-lan
```

In LAN mode, the app uses these ports:

- frontend: `http://<wifi-ip>:4173`
- backend: `http://<wifi-ip>:4174`

Important notes:

- Open the real Wi-Fi IP, not `0.0.0.0`.
- This helper is for macOS and expects the Wi-Fi interface to be `en0`.
- If the Wi-Fi IP cannot be found, use the normal localhost commands instead.
- Use this only on a trusted local network. The dev demo users can be reached from other devices on that Wi-Fi.

### Default login credentials (development only)

| Username | Password |
|----------|----------|
| user     | user     |
| admin    | admin    |

These accounts exist only in development mode. They are not in production.

---

## How the frontend talks to the backend

The frontend needs to know the backend address. `make front` sets this automatically.
Browser JSON requests go to backend paths that start with `/api`.
Live updates use the WebSocket path `/ws`.

If you start the frontend with `npm run dev` instead, create the file `frontend/.env.development.local` and put this inside:

```
VITE_BACKEND_URL=http://localhost:8000
```

> **Important:** Always use `localhost` for both. Do not mix `localhost` and `127.0.0.1` — the browser may stop sending login cookies if you do.

In LAN mode, use the same Wi-Fi IP on both sides:

- frontend URL: `http://<wifi-ip>:4173`
- backend URL: `http://<wifi-ip>:4174`

---

## Adding a new library

### Python library (for the backend)

```bash
uv add package-name
```

For a library only used in development (like a testing tool):

```bash
uv add --dev package-name
```

### JavaScript library (for the frontend)

```bash
cd frontend
npm install package-name
```

For a library only used in development:

```bash
cd frontend
npm install -D package-name
```

> Do not edit the dependency files by hand. Use these commands instead — they also update the lock files automatically.

---

## Running tests

### Backend tests

```bash
uv run pytest
```

### Frontend unit tests

```bash
cd frontend
npm test
```

### Schemio interpreter tests

```bash
make schemio-test
```

### End-to-end tests (browser automation)

```bash
cd frontend
npm run test:e2e
```

Playwright opens a real browser, clicks through the app, and checks that everything works.

### Run all tests at once

From the project root:

```bash
make test
```

---

## Formatting code

Formatting makes code look consistent (correct indentation, spacing, etc.).

Python:

```bash
uv run ruff format .
```

Frontend:

```bash
cd frontend
npm run format
```

Or both at once:

```bash
make format
```

---

## Useful make shortcuts

| Command | What it does |
|---------|--------------|
| `make setup` | First-time install of everything |
| `make back` | Start backend with auto-reload |
| `make back-once` | Start backend without auto-reload |
| `make front` | Start frontend dev server |
| `make open` | Open the app in the browser |
| `make format` | Format all code |
| `make test` | Run all tests |

---

## Updating dependencies

Safe update (stays within the same major versions — recommended):

```bash
make deps-update-safe
```

After updating, always run tests to make sure nothing broke:

```bash
make test
make test-e2e-docker
```

---

## Docker (optional, for deployment)

Docker packages the app into containers so it runs the same way everywhere.
You do not need Docker for local development. Use it when you want to test how the app behaves in production.
The root `docker-compose.yml` is written for tlfpaas autodeploy. Local Docker commands add `docker-compose.local.yml`
on top of it so local ports and dev-only settings stay out of the deploy file.

Quick local test with Docker:

```bash
make back-docker
make front-docker
make open-docker
```

Open in browser:
- Frontend: `http://localhost:8088`
- Backend health check: `http://localhost:8089/api/health`

Stop and remove containers:

```bash
make stop-docker
make clean-docker
```

---

## Security notes (for learning)

- Passwords are stored as Argon2 hashes — not as plain text.
- Login uses `HttpOnly` cookies so JavaScript cannot read them.
- `SameSite=Lax` cookies protect against most cross-site request attacks.
- In production, tlfpaas routes the frontend and backend through one public URL.
- Route `/api` and `/ws` to the backend container. Route all other paths to the frontend container.
- WebSocket routing for `/ws` must allow connection upgrades.

---

## tlfpaas deployment

Schemes is designed for tlfpaas autodeploy.
The public app URL is:

```text
https://scheme.tlfedu.tech
```

tlfpaas reads the root `docker-compose.yml`, builds the two images, and routes traffic like this:

```text
/api* -> backend
/ws*  -> backend
/*    -> frontend
```

The root `.docker.env` file contains only non-secret deploy settings:

```env
APP_MODE=prod
FRONTEND_ORIGIN=https://scheme.tlfedu.tech
```

Add this secret in the tlfpaas Secrets UI before deploying:

| Variable | What it is |
|----------|------------|
| `COOKIE_SECRET` | Secret key for signing cookies — use a long random string |

Do not put `COOKIE_SECRET`, API keys, tokens, or passwords in `.docker.env`.

## Schemio student handbook

The English lessons and gate reference live in [the Schemio handbook](https://leaders.tech/schemio-doc/index.html).
To preview the standalone site, run these commands from the repository root:

```bash
cd frontend
python3 -m http.server 8080 --bind 127.0.0.1
```

Open [the handbook](http://127.0.0.1:8080/schemio-doc/index.html). To publish it,
copy the complete `schemio-doc/` folder, including its bundled `playground/`
directory, to the static host. It needs no backend, account or external assets.

The checked-in playground supports vectors-v1. After changing the vectors-v1 editor,
refresh this bundle with `cd frontend && npm run build:docs` and run `make test`.
