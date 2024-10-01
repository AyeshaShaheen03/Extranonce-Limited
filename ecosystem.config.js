// pm2 for local machine: 
module.exports = {
  apps: [{
    name: "xn-web",
    script: "./server.js",
    cwd: "C:/Users/Pc1/Desktop/xn-web",
    watch: true,
    autorestart: true,
    // max_restarts: 10,
    max_memory_restart: '500M',
    interpreter: 'C:\\Program Files\\nodejs\\node.exe',
    env: {
      PORT: 3002,
      NODE_ENV: "production",
    }
  }]
};



// pm2 for local machine and inside the container:
// module.exports = {
//   apps: [
//     {
//       name: "xn-web-local",
//       script: "./server.js",
//       cwd: "C:/Users/Pc1/Desktop/xn-web",
//       watch: false,
//       autorestart: true,
//       max_restarts: 10,
//       max_memory_restart: '500M',
//       interpreter: 'C:\\Program Files\\nodejs\\node.exe',
//       env_local: {
//         PORT: 3002,
//         NODE_ENV: "production",
//       },
//     },
//     {
//       name: "xn-web",
//       script: "./server.js",
//       cwd: "/usr/src/app",  // Path for Docker (inside container)
//       // cwd: "/workin/app", 
//       watch: false,
//       autorestart: true,
//       max_restarts: 10,
//       max_memory_restart: '500M',
//       interpreter: 'node', // No need for absolute path inside Docker
//       env_docker: {
//         // 3000 port also using bydefault next.js website , so give also 3000 port for pm2
//         PORT: 3000,
//         NODE_ENV: "production",
//       },
//     }
//   ],
// };
