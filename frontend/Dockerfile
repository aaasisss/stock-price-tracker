FROM node:22-alpine

WORKDIR /app

COPY package*.json ./
COPY package.json ./

RUN npm ci

COPY . .

EXPOSE 4173

CMD ["npm", "run", "preview"] 