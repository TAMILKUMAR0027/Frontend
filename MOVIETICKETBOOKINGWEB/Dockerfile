# Stage 1: Build the React Frontend
FROM node:20-alpine AS frontend-build
WORKDIR /app/frontend
COPY frontend/package*.json ./
RUN npm install
COPY frontend/ ./
RUN npm run build

# Stage 2: Build the Java Backend
FROM maven:3.9.6-eclipse-temurin-17 AS backend-build
WORKDIR /app
# Copy the backend source
COPY MovieTicketBookingJavaProject/ ./
# Copy the built frontend into Spring Boot's static resources folder
# Note: This will overwrite the old static files in src/main/resources/static
COPY --from=frontend-build /app/frontend/dist ./src/main/resources/static/
# Build the JAR
RUN mvn clean package -DskipTests

# Stage 3: Run the Application
FROM eclipse-temurin:17-jre-alpine
WORKDIR /app
COPY --from=backend-build /app/target/*.jar app.jar

# Render uses the PORT environment variable
ENV PORT=8080
EXPOSE 8080

# Start the application
ENTRYPOINT ["java", "-Dserver.port=${PORT}", "-jar", "app.jar"]
