export const swaggerOptions = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "API Blablabook",
      version: "1.0.0",
      description: "Documentation de l'API Blablabook",
    },
  },
  apis: [
    "./src/router/**/*.js", // routes
    "./src/swagger/**/*.js", // schemas & components
  ],
};
