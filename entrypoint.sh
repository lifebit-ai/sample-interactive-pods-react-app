#!/bin/sh
set -e

service nginx stop

if [ -z "${PUBLIC_URL}" ] ; then
  echo "Missing PUBLIC_URL environment variable!"
  exit 1
fi

# add support for longer hash maps
sed -i '/http\s*{/a \    map_hash_bucket_size 128;' /etc/nginx/nginx.conf

# Replace env vars in template and write to nginx config
envsubst '$PUBLIC_URL' < /etc/nginx/nginx.conf.template > /tmp/default.conf
envsubst '$ACCESS_TOKEN' < /tmp/default.conf > /etc/nginx/conf.d/default.conf

# Start nginx in the foreground
exec nginx -g 'daemon off;'
