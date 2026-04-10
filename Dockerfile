FROM node:24-alpine

WORKDIR /app

COPY package*.json ./

# Install the project dependencies
RUN npm ci 

COPY ./ .

RUN npm run build \
&& npm prune --production

# Create necessary directories and set permissions
RUN mkdir -p /app/logs \
    && mkdir -p /app/temp \
    && mkdir -p /app/logs/applications \
    && mkdir -p /app/logs/exceptions \
    && mkdir -p /app/logs/errors \
    && chmod -R 777 /app/logs 

EXPOSE 8080

CMD ["node", "dist/src/main.js"]
