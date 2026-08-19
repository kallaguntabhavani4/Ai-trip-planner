# Dockerfile for ByteXL Cloud Deployment
FROM node:20-alpine

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy application source code
COPY . .

# Build React production bundle
RUN npm run build

# Copy built dist files to top level for ByteXL S3 static deployment
RUN cp -r dist/* .

# Expose server port 3000
EXPOSE 3000
ENV PORT=3000
ENV NODE_ENV=production

# Start Node.js Express backend server
CMD ["node", "server/index.js"]
