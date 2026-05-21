# Stage 1: Build stage using gradle JDK 21
FROM gradle:8-jdk21 AS builder
WORKDIR /app

# Copy gradle wrappers and configuration files
COPY gradle/ gradle/
COPY gradlew build.gradle.kts settings.gradle.kts ./

# Cache dependencies
RUN ./gradlew dependencies --no-daemon

# Copy source code and build
COPY src/ src/
RUN ./gradlew bootJar --no-daemon -x test

# Stage 2: Minimal runtime image
FROM eclipse-temurin:21-jre-alpine
WORKDIR /app
COPY --from=builder /app/build/libs/*.jar app.jar

EXPOSE 8081
ENTRYPOINT ["java", "-jar", "app.jar"]
