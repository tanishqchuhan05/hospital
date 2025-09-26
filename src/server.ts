import express, { Application, Request, Response } from "express";
import dotenv from "dotenv";
import { connectDB } from "./db/config";

dotenv.config();

export class Server {
  private app: Application;
  private port: number | string;

  constructor(port: number | string) {
    this.app = express();
    this.port = port;
    this.configure();
    this.routes();
  }

  private configure(): void {
    this.app.use(express.json());
  }

  private routes(): void {
    this.app.get("/", (req: Request, res: Response) => {
      res.send("Hospital API is running!");
    });
  }

  public async start(): Promise<void> {
    try {
      await connectDB();
      this.app.listen(this.port, () => {
        console.log(`Server is running on port ${this.port}`);
      });
    } catch (error) {
      console.error("Failed to start server:", error);
      process.exit(1);
    }
  }
}

// Bootstrap the server
const PORT = process.env.PORT || 3000;
const server = new Server(PORT);
server.start();
