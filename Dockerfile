# Use Node.js LTS image
FROM node:18-alpine AS builder

# Set working directory
WORKDIR /app

#copy package files
COPY package*.json ./

#install dependencies
RUN npm install

#copy project files
COPY . .

# Build the app
RUN npm run build

# CMD ["npm", "run", "start:dev"]

# Production image
FROM node:18-alpine AS production

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install only production dependencies
RUN npm install --only=production

# Copy build output from builder
COPY --from=builder /app/dist ./dist

# # Copy any other necessary files (like env, prisma migrations if needed)
# COPY .env .env

# Expose app port (NestJS default 3000)
EXPOSE 3000

# Start the app
CMD ["node", "dist/main"]
