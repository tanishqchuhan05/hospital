import "reflect-metadata";
import { DataSource } from "typeorm";
import dotenv from "dotenv";

dotenv.config();

export const connectDB = async () => {
  try {
    const connection = new DataSource({
      type: "mysql",
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT) || 3306,
      username: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      entities: [__dirname + "/models/*.ts"],
      synchronize: true,
      logging: false,
    });
    await connection.initialize();
    return connection;
  } catch (error) {
    console.error("DB Connection Error:", error);
    process.exit(1); // Exit app if DB fails}
  }
};
