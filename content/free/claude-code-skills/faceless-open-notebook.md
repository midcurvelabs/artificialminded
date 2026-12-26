---
id: faceless-open-notebook
title: Run your own NotebookLM style research tool with Open Notebook
summary: Free and open source: your sources, chat with citations and podcasts with up to four speakers, on your machine.
dm_word: SKILLS
added: 2026-12-26
checked: 2026-12-26
---

Open Notebook is a self-hosted alternative to NotebookLM. You add PDFs, videos, audio and web pages, search them, chat with answers that cite them, and make podcasts with one to four speakers.

[github.com/lfnovo/open-notebook](https://github.com/lfnovo/open-notebook) by Luis Novo. MIT licence.

### Set it up with Docker

1. Download the project's compose file into an empty folder.

```bash
curl -o docker-compose.yml https://raw.githubusercontent.com/lfnovo/open-notebook/main/docker-compose.yml
```

2. Before you start it, open the file and change the two port lines to `"127.0.0.1:8502:8502"` and `"127.0.0.1:5055:5055"`. As shipped, the app is reachable from your whole network and has no password. The other option is to set `OPEN_NOTEBOOK_PASSWORD`.
3. Create your own secret key, so the public placeholder is never used

```bash
echo "OPEN_NOTEBOOK_ENCRYPTION_KEY=$(openssl rand -hex 32)" > .env
docker compose up -d
```

4. Wait about 30 seconds and open `http://localhost:8502`.

### Connect a model

Add a provider inside the app: your own API key for one of 20+ providers, or a local server such as Ollama. Some providers have no embedding models, so check the [provider table](https://github.com/lfnovo/open-notebook#provider-support-matrix).

### What it costs

The app is free. A cloud provider bills your key for what you use. Local models cost nothing per call but need decent hardware, and only then does everything stay on your machine.
