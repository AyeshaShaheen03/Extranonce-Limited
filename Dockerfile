# Docker without using pm2 inside the container
FROM node:18
WORKDIR /usr/src/app
COPY package.json package-lock.json ./
# RUN npm config set registry https://registry.npmjs.org/
# RUN npm config set strict-ssl false
RUN npm install
RUN npm install -g pm2 
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm" , "start"]



# when pm2 also using inside the Docker container
# FROM node:18
# WORKDIR /usr/src/app
# COPY package.json package-lock.json ./
# RUN npm install
# RUN npm install -g pm2 
# COPY . .
# RUN npm run build
# # App and pm2 will run on same port 3000, inside the docker container
# EXPOSE 3000
# # CMD ["pm2-runtime", "start", "ecosystem.config.js"]
# CMD ["node", "server.js"]

