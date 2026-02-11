FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

# For development, we don't copy dist, because we use start:dev
CMD ["npm", "run", "start:dev"]
