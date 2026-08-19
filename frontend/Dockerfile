# ---- Build stage ----
FROM node:18-alpine AS build

WORKDIR /app

# Copy package files and install dependencies
COPY package*.json ./
# .dockerignore (created) excludes node_modules and build artifacts so the next COPY won't overwrite
RUN npm ci

# Copy source code
COPY . .

# Pass VITE build args through to Vite
ARG VITE_API_URL
ENV VITE_API_URL=${VITE_API_URL}

# Build the app (Vite)
RUN npm run build

# ---- Production stage ----
FROM nginx:alpine

# Copy built files from build stage to nginx serve directory
COPY --from=build /app/dist /usr/share/nginx/html

# Expose port 80 (default for nginx)
EXPOSE 80

# Nginx will start automatically
CMD ["nginx", "-g", "daemon off;"]

