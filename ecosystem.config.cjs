module.exports = {
  apps: [
    {
      name: "portfolio",
      cwd: "/home/hendiksaputra/portfolio",
      script: "server.js",
      instances: 1,
      autorestart: true,
      watch: false,
      max_memory_restart: "512M",
      env: {
        NODE_ENV: "production",
        PORT: 3002,
        HOSTNAME: "0.0.0.0",
      },
    },
  ],
};
