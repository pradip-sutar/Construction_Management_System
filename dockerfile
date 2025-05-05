# Step 1: Use an official Node.js image as the base image
FROM node:20.16.0

# Step 2: Set the working directory inside the container
WORKDIR /app

# Step 3: Copy the package.json and package-lock.json to the container
COPY package*.json ./

# Step 4: Install the dependencies
RUN npm install

# Step 5: Update Browserslist and install the dependencies
RUN npx update-browserslist-db@latest

# Step 6: Copy the rest of the app's source code into the container
COPY . .

# Step 7: Build the React app for production
RUN npm run build

# Step 8: Install a simple HTTP server to serve the static files
RUN npm install -g serve

# Step 9: Expose the port to be used by the container
EXPOSE 3000

# Step 10: Set the command to serve the app on port 3000
CMD ["serve", "-s", "build", "-l", "3001"]
