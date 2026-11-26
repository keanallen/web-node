# Start with the official Node.js 24 image on a small Alpine Linux base.
FROM node:24-alpine
# Use /app as the working folder inside the image.
WORKDIR /app
# Copy the npm package files first so Docker can reuse the dependency layer when app code changes.
COPY package.json package-lock.json ./
# Install the exact dependency versions recorded in package-lock.json.
RUN npm ci --omit=dev
# Copy the project files allowed by .dockerignore into /app.
COPY . /app
# Run the app as the non-root user provided by the Node.js image.
USER node
# Document the container port used by the app. The docker run -p flag publishes it.
EXPOSE 3000
# Start the Node.js server when a container runs this image.
CMD ["node", "app.js"]
