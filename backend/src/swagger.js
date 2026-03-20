// backend/src/swagger.js
const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Quora Lite API',
      version: '1.0.0',
      description: 'A RESTful API for a Quora-like Q&A platform',
      contact: {
        name: 'Development Team',
        email: 'team@quoralite.com'
      }
    },
    servers: [
      {
        url: 'http://localhost:3001',
        description: 'Development server'
      },
      {
        url: 'https://api.quoralite.com',
        description: 'Production server'
      }
    ],
    tags: [
      {
        name: 'Users',
        description: 'User management endpoints'
      },
      {
        name: 'Questions',
        description: 'Question posting and retrieval endpoints'
      },
      {
        name: 'Answers',
        description: 'Answer submission and voting endpoints'
      }
    ]
  },
  apis: ['./src/routes/*.js']
};

module.exports = swaggerJsdoc(options);
