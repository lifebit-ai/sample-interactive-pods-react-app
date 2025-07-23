FROM node:18 as builder

RUN mkdir /src
ADD . /src
WORKDIR /src
RUN npm install
RUN npm run build

FROM nginx

RUN rm -drf /usr/share/nginx/html/*
COPY --from=builder /src/dist /usr/share/nginx/html/

COPY nginx.conf.template /etc/nginx/nginx.conf.template
COPY entrypoint.sh /entrypoint.sh

ENV PUBLIC_URL=""
ENV ACCESS_TOKEN="sample-token"

EXPOSE 80
USER root
ENTRYPOINT ["/entrypoint.sh"]
