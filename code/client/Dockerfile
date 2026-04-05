# FROM node:20-alpine AS builder

# WORKDIR /app

# ARG VITE_API_URL=http://localhost:5000
# ENV VITE_API_URL=$VITE_API_URL

# COPY package*.json ./
# RUN npm install

# COPY . .
# RUN npm run build

# EXPOSE 4173

# CMD ["npm","run","preview","--","--host","0.0.0.0","--port","4173"]

FROM node:20-alpine AS builder

WORKDIR /app

ARG VITE_API_URL=/api
ENV VITE_API_URL=$VITE_API_URL

COPY package*.json ./

RUN npm install

COPY . .

RUN npm run build

FROM nginx:alpine

COPY nginx/default.conf /etc/nginx/conf.d/default.conf

COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
