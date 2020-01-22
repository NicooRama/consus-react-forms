FROM node:10-alpine
# Create app directory
WORKDIR /usr/src/consus-iu
COPY . .
RUN npm install
RUN npm install storybook -g
EXPOSE 6006
CMD npm run storybook