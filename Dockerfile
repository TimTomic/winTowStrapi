# Node.js Basis-Image
FROM node:18-alpine

# Arbeitsverzeichnis
WORKDIR /app

# Nur package.json + package-lock.json zuerst kopieren (Caching)
COPY package*.json ./

# Abhängigkeiten installieren
RUN npm install

# Restlichen Code kopieren
COPY . .

# Strapi builden
RUN npm run build

# Port (Strapi läuft auf 1337)
EXPOSE 1337

# Startbefehl
CMD ["npm", "run", "start"]
