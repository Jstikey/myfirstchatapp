const EventEmitter = require("events");
const myEmitter = new EventEmitter();

myEmitter.on("dataChanged", (newData) => {
  console.log("Data updated:", newData);
});

myEmitter.emit("dataChanged", { name: "Alice" });

// Node.js server
const WebSocket = require("ws");
const wss = new WebSocket.Server({ port: 8080 });

wss.on("connection", (ws) => {
  ws.send("Connected!");
});

// Later, when data changes
wss.clients.forEach((client) => {
  if (client.readyState === WebSocket.OPEN) {
    client.send(JSON.stringify({ updated: true, data: newData }));
  }
});

myEmitter.on("dataChanged", (newData) => {
  broadcastToClients(newData); // send to frontend
});
