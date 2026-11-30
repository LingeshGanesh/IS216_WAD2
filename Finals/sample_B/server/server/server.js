const express = require("express");
const cors = require("cors");

const server = express();
server.use(cors({ origin: /^http:\/\/localhost:\d+$/ }));
server.use(express.json());

const events = [
  { id: 1, title: "Hackathon", seats: 50 }, 
  { id: 2, title: "AI4Cyber", seats: 200 }, 
  { id: 3, title: "Business", seats: 25 }, 
]

server.get("/events", (req, res) => {
  res.json(events);
});


server.listen(8000, () => console.log("API running at http://localhost:8000"))