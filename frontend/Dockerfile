# Stage 1: Build the React application
FROM node:20-alpine AS build

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

# Stage 2: Serve the static files with Nginx
FROM nginx:stable-alpine

COPY --from=build /app/dist /usr/share/nginx/html

# Copy a basic nginx configuration if customized, otherwise default is fine
# For SPA routing, we'll write a simple nginx conf below if needed, but default serves index.html
EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
