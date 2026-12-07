import "dotenv/config";
import express from "express";
import cors from "cors";
import session from "express-session";
import mongoose from "mongoose";
import UserRoutes from "./Kambaz/Users/routes";
import CourseRoutes from "./Kambaz/Courses/routes";
import ModuleRoutes from "./Kambaz/Modules/routes";
import Lab5 from "./Lab5";
import Hello from "./Hello";
import AssignmentRoutes from "./Kambaz/Assignments/routes";
import Lab6 from "./Lab6";

const CONNECTION_STRING =
  process.env.DATABASE_CONNECTION_STRING || "mongodb://127.0.0.1:27017/kambaz";
await mongoose.connect(CONNECTION_STRING, { serverSelectionTimeoutMS: 5000 });

const app = express();
const isProd = process.env.SERVER_ENV !== "development";
if (isProd) app.set("trust proxy", 1);
app.use(
  cors({
    credentials: true,
    origin: process.env.CLIENT_URL || "http://localhost:3000",
  }),
);
app.use(
  session({
    secret: process.env.SESSION_SECRET || "kambaz",
    resave: false,
    saveUninitialized: false,
    cookie: isProd ? { sameSite: "none", secure: true } : undefined,
  }),
);
app.use(express.json());

UserRoutes(app);
CourseRoutes(app);
ModuleRoutes(app);
Lab5(app);
AssignmentRoutes(app);
Lab6(app);
Hello(app);

app.listen(process.env.PORT || 4000);
