# ---- Production build ----
FROM node:18-alpine AS builder

WORKDIR /app

# Copy package files and install dependencies
COPY package*.json ./
RUN npm ci --only=production

# Copy source code
COPY . .

# ---- Final image ----
FROM node:18-alpine

WORKDIR /app

# Copy built dependencies and source from builder
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app ./

# Expose the port
EXPOSE 5000

# Set environment (can be overridden)
ENV NODE_ENV=production

# Start the server
CMD ["node", "src/server.js"]

