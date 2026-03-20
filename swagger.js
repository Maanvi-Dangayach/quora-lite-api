// backend/src/swagger.js
const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: { title: 'Quora Lite API', version: '1.0.0' }
  },
  apis: ['./src/routes/*.js']
};

module.exports = swaggerJsdoc(options);