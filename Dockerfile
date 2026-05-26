# Step 1: Build stage
FROM node:20-alpine AS builder
WORKDIR /node-app
COPY package*.json ./
RUN npm ci
COPY . .

# Step 2: Production stage
FROM node:20-alpine
WORKDIR /node-app
COPY package*.json ./
RUN npm ci --only=production
COPY --from=builder /app .

EXPOSE 3000
CMD ["npm", "start"]