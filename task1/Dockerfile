FROM node:22-alpine

# ARG exists only during build; default can be overridden with --build-arg
ARG BUILD_VERSION=1.0

# ENV is saved into the image and available at runtime
ENV APP_VERSION=$BUILD_VERSION
ENV COLOR=blue

WORKDIR /app
COPY server.js .

EXPOSE 3000
USER node

HEALTHCHECK --interval=10s --timeout=3s --retries=3 \
  CMD wget -qO- http://localhost:3000/health || exit 1

CMD ["node", "server.js"]
