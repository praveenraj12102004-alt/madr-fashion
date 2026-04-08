# Build backend
FROM maven:3.9-eclipse-temurin-21 AS backend-builder
WORKDIR /build/backend
COPY backend/pom.xml .
RUN mvn dependency:resolve -q
COPY backend/src ./src
RUN mvn clean package -DskipTests -q

# Build frontend
FROM node:18-alpine AS frontend-builder
WORKDIR /build/frontend
COPY frontend/package*.json ./
RUN npm install -q
COPY frontend/src ./src
COPY frontend/public ./public
RUN npm run build

# Runtime - serve with Spring Boot
FROM eclipse-temurin:21-jre-slim
WORKDIR /app
COPY --from=backend-builder /build/backend/target/*.jar app.jar
COPY --from=frontend-builder /build/frontend/build ./static
ENV PORT=8080
EXPOSE 8080
ENTRYPOINT ["java","-jar","app.jar"]
