FROM postgres:15-alpine
ENV POSTGRES_USER=user
ENV POSTGRES_PASSWORD=password
ENV POSTGRES_DB=mydb
COPY init.sql /docker-entrypoint-initdb.d/
EXPOSE 5432
