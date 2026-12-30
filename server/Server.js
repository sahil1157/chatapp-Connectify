import express from "express";
import { createServer } from "http";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./Config/db.js";
import router from "./Routes/Routing.js";
import errorMiddleware from "./middleware/error-middleware.js";
import cookieParser from "cookie-parser";
import chatRoutes from "./Routes/chatRoutes.js";
import bodyParser from "body-parser";
import colors from "colors";
import { initializeSocket } from "./Socketio.js";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

dotenv.config();
connectDB();
// Initializing Express app
const app = express();
const port = process.env.PORT || 5000;
const server = createServer(app);

// Middleware
app.use(bodyParser.json());
app.use(cookieParser());
app.use(bodyParser.urlencoded({ extended: true }));
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
app.use(
  cors({
    origin: [
      "https://chatapp-connectify.netlify.app",
      "https://chatapp-connectify.onrender.com",
      "http://localhost:3000",
    ],

    // origin: 'http://localhost:3000',
    credentials: true,
  })
);

// Router middleware
app.use("/", router);
app.use("/chat", chatRoutes);

// Error middleware
app.use(errorMiddleware);

// Initialize Socket.io
const io = initializeSocket(server);

// Start server
server.listen(port, () => {
  console.log(colors.red.bold(`Server is running on port ${port}`));
});
