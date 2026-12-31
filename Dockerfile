# syntax=docker/dockerfile:1

FROM sbtscala/scala-sbt:eclipse-temurin-21.0.13.1_2_1.13.2_3.9.0 AS build
WORKDIR /src
COPY build.sbt .scalafmt.conf ./
COPY project/build.properties project/plugins.sbt project/
RUN sbt "gateway/update"
COPY modules modules
RUN sbt "gateway/assembly" \
  && cp modules/gateway/target/scala-*/fairweir.jar /fairweir.jar

FROM eclipse-temurin:21-jre-alpine
RUN addgroup -S fairweir && adduser -S fairweir -G fairweir
COPY --from=build /fairweir.jar /app/fairweir.jar
ENV FAIRWEIR_LISTEN_HOST=0.0.0.0 FAIRWEIR_ADMIN_HOST=0.0.0.0
USER fairweir
WORKDIR /work
EXPOSE 8080 9090
ENTRYPOINT ["java", "-jar", "/app/fairweir.jar"]
CMD ["help"]
