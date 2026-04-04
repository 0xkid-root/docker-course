# 🚀 Docker Multi-Stage Builds (Simple Guide)

---

# 📌 What is Multi-Stage Build?

👉 **Multi-stage build** means:

> Using **multiple stages inside one Dockerfile** to build and run your app.

---

# 🧠 Why do we need it?

Without multi-stage ❌

* Image size = BIG 😓
* Contains:

  * source code
  * dev dependencies
  * build tools

👉 Not good for production

---

With multi-stage ✅

* Image size = SMALL ⚡
* Contains only:

  * final build files
  * production dependencies

---

# 🔥 Simple Idea

👉 Step 1: Build app
👉 Step 2: Run clean version

---

# 📦 Basic Example (Node.js Backend)

## ❌ Without Multi-Stage

```dockerfile
FROM node:20

WORKDIR /app
COPY . .
RUN npm install
RUN npm run build

CMD ["node", "dist/server.js"]
```

### 🚫 Problem:

* Includes everything
* Large image
* Slow

---

## ✅ With Multi-Stage

```dockerfile
# Stage 1: Build
FROM node:20 AS builder

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build


# Stage 2: Production
FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install --omit=dev

COPY --from=builder /app/dist ./dist

CMD ["node", "dist/server.js"]
```

---

# 🔍 Explanation (Very Simple)

## 🧱 Stage 1 → builder

* Installs all dependencies
* Builds the app
* Creates `dist/` folder

👉 This stage is temporary (not used in final image)

---

## 🚀 Stage 2 → production

* Starts fresh clean image
* Installs only production dependencies
* Copies only built files

👉 This is the final image

---

# 🎯 Final Result

| Feature     | Without | With Multi-Stage |
| ----------- | ------- | ---------------- |
| Size        | ❌ Big   | ✅ Small          |
| Speed       | ❌ Slow  | ✅ Fast           |
| Security    | ❌ Risky | ✅ Safe           |
| Cleanliness | ❌ Messy | ✅ Clean          |

---

# 🧠 Real-Life Analogy

👉 Multi-stage = cooking process

* Kitchen (Stage 1) → messy cooking
* Plate (Stage 2) → clean food served

---

# 🌐 Frontend Example (React / Vite)

```dockerfile
# Stage 1: Build
FROM node:20 AS builder

WORKDIR /app
COPY . .
RUN npm install
RUN npm run build


# Stage 2: Serve with Nginx
FROM nginx:alpine

COPY --from=builder /app/dist /usr/share/nginx/html
```

---

# 💡 Why use Nginx?

* Fast ⚡
* Lightweight
* Best for static files

---

# ⚠️ Important Rules

✔ Always separate build & production
✔ Use `alpine` image (smaller)
✔ Copy only required files
✔ Remove dev dependencies

---

# ❌ Common Mistakes

❌ Using only one stage
❌ Copying full project in production
❌ Not removing dev dependencies
❌ Using heavy base images

---

# ⚡ Multi-Stage vs Docker Cache

| Feature | Multi-Stage | Cache         |
| ------- | ----------- | ------------- |
| Purpose | Small image | Faster builds |
| Use     | Production  | Development   |

---

# 🧪 How to Build & Run

```bash
docker build -t my-app .
docker run -p 5000:5000 my-app
```

---

# 🏁 Final Summary

👉 Multi-stage build helps you:

* Reduce image size
* Improve performance
* Increase security
* Keep image clean

---

# 🎯 When to Use

✅ React / Next.js apps
✅ Node.js backend
✅ Production deployment
✅ Any app with build step

---

# 🔥 Pro Tip

👉 Always use this pattern:

```dockerfile
COPY package*.json ./
RUN npm install
```

Then:

```dockerfile
COPY . .
```

👉 This improves Docker caching ⚡

---

# 🚀 Conclusion

👉 Multi-stage = **build + clean + optimize**

👉 It is a **must-know concept for developers & interviews**

