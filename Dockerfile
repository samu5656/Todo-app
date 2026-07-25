# Use an official node.js runtime as a parent image
FROM node:22-alpine

#Set the working directory
WORKDIR /app

#copy package.json and package-lock.json tothe container
COPY package*.json .

#Install all dependencies
RUN npm install

#Copy rest of our code
COPY . .

#Expose the port that app runs on
EXPOSE 5003

#Define the command to tun the application
CMD ["node","./src/server.js"]

