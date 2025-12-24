FROM node:20-alpine

WORKDIR /app

# Install deps
COPY package.json pnpm-lock.yaml* ./
RUN corepack enable && pnpm install

# Copy app
COPY . .

EXPOSE 3000
CMD ["sh", "-c", "pnpm dev --hostname 0.0.0.0 --port 3000"]
