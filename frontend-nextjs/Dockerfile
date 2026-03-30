# Alwasy look up long term support (LTS)
# It's a version of software that the maintainers have 
# committed to supporting, patching, and keeping stable 
# for an extended period — usually 2-3 years.

FROM node:22-alpine

# This is the deafult 
WORKDIR /app 

# Copies all json packages
COPY package*.json ./

# Install dependecies inside of the container
RUN npm install

# Copies everthing else from your proj into container
COPY . .

# Builds Next.js for prod
RUN npm run build

# Docs that the container listens on port 3000
EXPOSE 3000

# What commands starts when the container starts
CMD ["npm", "start"]