# Step 1: Build the Angular application
# Defining node image and giving alias as node-helper
# It's better to define version otherwise we might face issues in future builds
FROM node:16-alpine as node-helper

# Accepting build-arg to create environment specific build
# It is useful when we have multiple environments (e.g: dev, tst, staging, prod)
# Default value is development
ARG build_env=development

# Creating virtual directory inside docker image
WORKDIR /app

# Cleaning npm cache forcefully
RUN npm cache clean --force

# Copying files from local machine to virtual docker image directory
COPY package*.json ./

# Installing dependencies for the project
RUN npm install

# Copying the rest of the files
COPY . .

# Creating Angular build
RUN npm run build -- --configuration=$build_env

# Step 2: Serve the application using Nginx
# Defining nginx image
FROM nginx:1.20 AS ngx

# Copying compiled code from dist to nginx folder for serving
COPY --from=node-helper /app/dist/web_lis /usr/share/nginx/html

# Copying nginx config from local to image
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Exposing internal port
EXPOSE 80

# Starting nginx server
CMD ["nginx", "-g", "daemon off;"]

