FROM oven/bun:1

WORKDIR /app

COPY src/ ./src

COPY package.json ./

RUN bun install

RUN bun build src/index.ts --outdir=dist/

CMD ["bun", "run", "dist/index.js"]
