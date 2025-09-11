module.exports = {
  apps: [{
    name: "hailey-production-app",
    script: "npm",
    args: "start-production",
    instances: 1,
    autorestart: true,
    watch: false,
    max_memory_restart: "8G",
    exec_mode: "cluster"
 }]
}
