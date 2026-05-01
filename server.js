
const express = require('express');
const app = express();
const PORT = 3000;


app.use(express.json());


let users = [];
let nextId = 1;


function createResponse(message, data = null) {
  return {
    message,
    time: new Date().toLocaleString(),
    ...(data && { data })
  };
}


app.use((req, res, next) => {
  console.log(`Request received at: ${new Date().toLocaleString()}`);
  console.log(`${req.method} ${req.url}`);
  next();
});


app.get('/', (req, res) => {
  res.json(createResponse("Server Running"));
});

// GET all users
app.get('/users', (req, res) => {
  res.json(createResponse("Users fetched successfully", users));
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});