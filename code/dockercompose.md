# 🚀 Docker Compose – Complete Guide (Simple & Practical)

---

# 📌 What is Docker Compose?

**Docker Compose** is a tool that helps you run **multiple containers together** using a single file.

👉 Instead of running many commands like:

```
docker run ...
docker run ...
docker run ...
```

You just run:

```
docker compose up
```

---

# 🧠 Why Use Docker Compose?

In real projects, you have:

* Backend (Node.js)
* Frontend (React / Vite)
* Database (MongoDB / MySQL)

Without Compose ❌
👉 You start each manually

With Compose ✅
👉 One command runs everything

---

# 📂 Project Example Structure

```
project/
│
├── client/
│   └── Dockerfile
│
├── server/
│   └── Dockerfile
│
├── docker-compose.yml
└── .env
```

---

# 📦 docker-compose.yml (Basic Example)

```yaml
services:
  server:
    build:
      context: ./server
    ports:
      - "5000:5000"
    environment:
      PORT: 5000

  client:
    build:
      context: ./client
    ports:
      - "4173:4173"
    depends_on:
      - server
```

---

# 🔑 Core Concepts (Very Important)

## 1. services

Each container = one service

```yaml
services:
  server:
  client:
```

---

## 2. build

Tells Docker where your Dockerfile is

```yaml
build:
  context: ./server
```

---

## 3. ports

Connect container to your system

```yaml
"5000:5000"
```

👉 Format:

```
host_port:container_port
```

---

## 4. environment

Pass variables to container

```yaml
environment:
  MONGODB_URI: mongodb://localhost:27017
```

---

## 5. depends_on

Controls startup order

```yaml
depends_on:
  - server
```

---

## 6. volumes (Important for development)

```yaml
volumes:
  - .:/app
```

👉 Syncs your local code with container (live reload)

---

# ⚡ Important Commands

## ▶️ Start containers

```
docker compose up
```

---

## 🔨 Build + Start

```
docker compose up --build
```

---

## 🔕 Run in background

```
docker compose up -d
```

---

## 🚀 Full powerful command

```
docker compose up -d --build
```

👉 This does:

* Build images
* Start containers
* Run in background

---

## 🛑 Stop everything

```
docker compose down
```

---

## 🔄 Restart

```
docker compose restart
```

---

## 📜 View logs

```
docker compose logs
```

---

## 👀 Live logs

```
docker compose logs -f
```

---

## 🎯 Logs of specific service

```
docker compose logs server
```

👉 Use when:

* Backend not working
* API errors
* Server crash

---

## 🧱 Build only

```
docker compose build
```

---

## 🐚 Enter container

```
docker exec -it container_name sh
```

---

# 🔥 Real Developer Workflow

## First time

```
docker compose up --build
```

## Daily use

```
docker compose up
```

## Debug backend

```
docker compose logs -f server
```

## Stop project

```
docker compose down
```

---

# 📄 .env File (Recommended)

Create `.env` file:

```
SERVER_PORT=5000
CLIENT_PORT=4173
MONGODB_URI=mongodb://localhost:27017/mydb
VITE_API_URL=http://localhost:5000
```

Use in compose:

```yaml
ports:
  - "${SERVER_PORT}:${SERVER_PORT}"
```

---

# 🧠 How Docker Compose Works Internally

1. Reads `docker-compose.yml`
2. Builds images (if needed)
3. Creates containers
4. Connects them via network
5. Starts all services

---

# 🔗 Networking (Important)

Inside Docker:

👉 Services talk using **service name**

Example:

```
http://server:5000
```

NOT:

```
localhost
```

---

# ⚠️ Common Mistakes

❌ Wrong indentation
❌ Missing `.env`
❌ Space in ports → `"3000: 3000"`
❌ Wrong build path
❌ Using `localhost` inside containers

---

# 🧹 Cleanup Commands

## Remove containers + volumes

```
docker compose down -v
```

## Remove unused images

```
docker system prune -a
```

---

# 🆚 Docker vs Docker Compose

| Feature        | Docker           | Docker Compose    |
| -------------- | ---------------- | ----------------- |
| Run containers | One by one       | Multiple together |
| Config         | CLI commands     | YAML file         |
| Best for       | Single container | Full app          |

---

# 🧠 Simple Analogy

👉 Docker = one machine
👉 Docker Compose = full factory

---

# 🎯 When to Use Docker Compose

✅ Full-stack apps
✅ Microservices
✅ Local development
✅ Testing environments

---

# 💡 Pro Tips

✔ Always use `.env`
✔ Use `-d` for background
✔ Use `--build` after changes
✔ Use logs for debugging
✔ Use volumes for development

---

# 🏁 Final Summary

* One file → controls everything
* One command → runs everything
* Easy to manage multi-container apps

---

🔥 If you're a developer:
👉 Docker Compose is **must-know for interviews + real projects**

---
