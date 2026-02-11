FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

# Vite in development mode
CMD ["npm", "run", "dev"]