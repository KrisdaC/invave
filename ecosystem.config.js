module.exports = {
  apps: [
    {
      name: "invave-platform",
      script: "npm",
      args: "start",
      env: {
        NODE_ENV: "production",
        PORT: 3000,
      },
    },
  ],
};
