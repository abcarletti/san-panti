# Stage 1: Dependencias base
FROM node:22-slim AS deps
WORKDIR /app

# Instalar pnpm de manera global
RUN npm install -g pnpm@10.34.9

# Copiar solo los archivos necesarios para instalar dependencias
COPY package.json pnpm-lock.yaml ./

# Instalar dependencias con capa de caché específica
RUN --mount=type=cache,id=pnpm,target=/pnpm/store pnpm install --frozen-lockfile

# Stage 2: Construcción de la aplicación
FROM node:22-slim AS builder
WORKDIR /app

# Instalar pnpm 
RUN npm install -g pnpm@10.34.9

# Copiar dependencias del stage anterior
COPY --from=deps /app/node_modules ./node_modules

# Copiar el resto del código fuente
COPY . .

# Construir la aplicación con optimización para producción
ENV NEXT_TELEMETRY_DISABLED=1
RUN pnpm run build

# Stage 3: Imagen para producción
FROM node:22-slim AS runner
WORKDIR /app

# Variables de entorno para producción
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

# Instalar solo las dependencias necesarias
RUN npm install -g pnpm@10.34.9

# Crear un usuario no-root para producción
RUN addgroup --system --gid 1001 nodejs && \
    adduser --system --uid 1001 nextjs && \
    mkdir -p /app/.next/cache && \
    chown -R nextjs:nodejs /app

# Copiar solo los archivos necesarios
COPY --from=builder --chown=nextjs:nodejs /app/next.config.ts ./
COPY --from=builder --chown=nextjs:nodejs /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next ./.next
COPY --from=builder --chown=nextjs:nodejs /app/node_modules ./node_modules
COPY --from=builder --chown=nextjs:nodejs /app/package.json ./package.json

# Instalar dependencias de sistema necesarias
RUN apt-get update -y && apt-get install -y openssl curl && apt-get clean && rm -rf /var/lib/apt/lists/*

# Cambiar al usuario no-root
USER nextjs

# Exponer el puerto de la aplicación
EXPOSE 3000

# Comando para correr la aplicación
CMD ["pnpm", "start"]