import "dotenv/config";
import express from "express";
import cors from "cors";
import { clerkMiddleware } from "@clerk/express";
import type { Request, Response, NextFunction } from "express";

import { employeeRoutes } from "./routes/employeeRoutes";
import { roleRoutes } from "./routes/roleRoutes";

const app = express();

const frontendUrl = process.env.FRONTEND_URL;

if (!frontendUrl) {
  throw new Error("FRONTEND_URL is required");
}

// Only the front-end's address is allowed to call this API from a browser.
app.use(cors({ origin: frontendUrl }));
app.use(
  clerkMiddleware({
    authorizedParties: [frontendUrl],
  })
);

app.use(express.json());

app.use("/api", employeeRoutes);
app.use("/api/roles", roleRoutes);

// Central error handler
app.use((
  error: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
) => {
  console.error(error);
  res.status(500).json({ error: "Unexpected server error" });
});

export default app;