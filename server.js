// pm2 only use in local machine 
const express = require('express');
const next = require('next');

const dev = process.env.NODE_ENV !== 'production';
const app = next({ dev });
const handle = app.getRequestHandler();

app.prepare().then(() => {
  const server = express();

  server.get('*', (req, res) => {
    return handle(req, res);
  });

// add new port number e.g. (3004/3005)
server.listen(3002, (err) => {
    if (err) throw err;
    console.log('> Ready on http://localhost:3002');
  });
});



// pm2 use in both, local machine and inside the Docker container 
// const express = require('express');
// const next = require('next');

// const dev = process.env.NODE_ENV !== 'production';
// const app = next({ dev });
// const handle = app.getRequestHandler();

// app.prepare().then(() => {
//   const server = express();

//   server.get('*', (req, res) => {
//     return handle(req, res);
//   });

//   // Dynamically assign the port from the environment variable
//   const port = process.env.PORT || 3000;  // Default to 3000 if PORT is not set
//   server.listen(port, (err) => {
//     if (err) throw err;
//     console.log(`> Ready on http://localhost:${port}`);
//   });
// });


// pm2 start ecosystem.config.js --env local 
// This will use PORT=3002 for local machine from the env_local environment. 

// Inside the Docker container, Your Dockerfile already has the command; 
// CMD ["pm2-runtime", "start", "ecosystem.config.js", "--env", "docker"]
// This will use PORT=3000 from the env_docker environment inside the container