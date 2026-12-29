FROM node:24-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
# Vite incrusta estos valores en el build: si cambian, hay que reconstruir la imagen
ARG VITE_API_URL
ARG VITE_MP_PUBLIC_KEY
ENV VITE_API_URL=$VITE_API_URL VITE_MP_PUBLIC_KEY=$VITE_MP_PUBLIC_KEY
RUN npm run build

FROM nginxinc/nginx-unprivileged:stable-alpine
ARG VITE_API_URL
ENV VITE_API_URL=$VITE_API_URL
COPY nginx.conf.template /etc/nginx/templates/default.conf.template
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 8080
