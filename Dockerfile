FROM node:22-alpine

WORKDIR /app

# Copy root configurations
COPY package*.json ./
COPY vite.config.js ./
COPY index.html ./

# Copy source directories
COPY src/ ./src/
COPY public/ ./public/

# Install root dependencies and build frontend
RUN npm install
RUN npm run build

# Setup backend server
WORKDIR /app/server
COPY server/package*.json ./
RUN npm install
COPY server/ ./

# Expose port and start
EXPOSE 8080
ENV PORT=8080

CMD ["node", "server.js"]
