# Stage 1: build frontend
FROM node:18-alpine AS build-frontend
WORKDIR /fe
COPY ./frontend/package.json ./frontend/package-lock.json* ./
RUN npm install
COPY ./frontend ./
RUN npm run build

# Stage 2: nginx serve + proxy
FROM nginx:1.27-alpine
COPY ./nginx/nginx.conf /etc/nginx/nginx.conf
COPY --from=build-frontend /fe/dist /usr/share/nginx/html
EXPOSE 80
