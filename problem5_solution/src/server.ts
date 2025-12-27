import app from "./app";
import { initDB } from "./database";

// declare running port.
const PORT = 3000;

// starting the express server.
async function start() {
  await initDB();
  app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
}

start();
