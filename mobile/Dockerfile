FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

EXPOSE 8081 19000 19006

# Start Expo Web with the Node CLI entry to avoid Windows .bin wrappers.
CMD ["node", "node_modules/expo/bin/cli", "start", "--web", "--port", "19006", "--host", "lan"]

