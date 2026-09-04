FROM node:18-bullseye

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

RUN npx prisma generate
RUN npx tsc

EXPOSE 3000
CMD ["node", "dist/server.js"]
