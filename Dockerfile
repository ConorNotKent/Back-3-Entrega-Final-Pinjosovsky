FROM node:alpine

WORKDIR /app

COPY package*.json ./

RUN npm install


COPY src ./src

COPY app.js .

COPY ./tests .

COPY ./docs .

EXPOSE 8080

CMD ["node", "app.js"]