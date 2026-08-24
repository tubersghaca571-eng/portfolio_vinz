FROM node:20-alpine AS base

FROM base AS builder
WORKDIR /app
COPY package*.json ./
COPY shared ./shared
COPY backend ./backend
RUN npm ci --workspaces --include-workspace-root
RUN npm run build --workspace=shared
RUN npm run build --workspace=backend

FROM base AS runner
WORKDIR /app
ENV NODE_ENV=production

COPY --from=builder /app/shared/dist ./shared/dist
COPY --from=builder /app/shared/node_modules ./shared/node_modules
COPY --from=builder /app/shared/package.json ./shared/package.json
COPY --from=builder /app/shared/prisma ./shared/prisma

COPY --from=builder /app/backend/dist ./backend/dist
COPY --from=builder /app/backend/node_modules ./backend/node_modules
COPY --from=builder /app/backend/package.json ./backend/package.json

WORKDIR /app/backend
EXPOSE 4000
CMD ["node", "dist/index.js"]