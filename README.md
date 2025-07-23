# What is this?

This project is a sample React Application with assets and routing.

The goal of this application is to demonstrate the ability to serve a react app using Interactive Session Pods.

Original code sourced from https://github.com/adriabama06/react-route-nginx-docker-example.

# Compiling

Run:

```
docker build . -t my-sample-app 
```

# Running

To run on port 8080 using `vscode-session/1.2.3.4-dns` as a prefix:

```
docker run -e PUBLIC_URL="vscode-session/1.2.3.4-dns" -p 28911:80 my-sample-app
```

The app will be available on `http://localhost:28911/vscode-session/1.2.3.4-dns`.
