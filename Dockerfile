FROM node:14
ADD . /app
WORKDIR /app
RUN npm install
EXPOSE 8080
CMD node server.js
