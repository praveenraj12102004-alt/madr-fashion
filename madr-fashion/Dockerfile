# Build backend
FROM maven:3.9-eclipse-temurin-21 AS backend-builder
WORKDIR /app/backend
COPY backend/pom.xml .
RUN mvn dependency:resolve
COPY backend/src ./src
RUN mvn clean package -DskipTests

# Build frontend
FROM node:18-alpine AS frontend-builder
WORKDIR /app/frontend
COPY frontend/package*.json .
RUN npm install
COPY frontend/src ./src
COPY frontend/public ./public
RUN npm run build

# Runtime
FROM eclipse-temurin:21-jre
WORKDIR /app
COPY --from=backend-builder /app/backend/target/*.jar app.jar
COPY --from=frontend-builder /app/frontend/build /static
EXPOSE 8080
ENTRYPOINT ["java","-jar","app.jar"]
