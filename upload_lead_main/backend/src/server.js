import express from "express";
import { connectMySQL } from "./lib/db.js";

import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import path from "path";
import cors from "cors";

import authRoutes from './routes/auth.route.js'
import hierarchyRoutes from './routes/hierarchy.route.js'
import C2aPowerPortRoutes from './routes/C2aPowerPort.routes.js'
import C2aParaquetRoutes from './routes/C2aParaquet.routes.js'
import C2aLleadsnecRoutes from './routes/C2aLleadsnec.routes.js'
import AeaAffPIRoutes from "./routes/AeaAffPI.routes.js"
import Robinlugo2Routes from "./routes/Robinlugo2.routes.js"
import TalcumRoutes from "./routes/Talcum.routes.js";
dotenv.config();

.00000
const app = express();
const PORT = process.env.PORT || 8000;
const __dirname = path.resolve(); 

app.use(cors());      
app.use(express.json({ limit: '10mb' }));
app.use(cookieParser());
app.use('/auth',authRoutes)
app.use("/api/C2aPowerPort",C2aPowerPortRoutes)
app.use("/api/C2aParaquet",C2aParaquetRoutes)
app.use("/api/C2aLleadsnec",C2aLleadsnecRoutes)
app.use("/api/AeaAffiliatesPersonalInjury",AeaAffPIRoutes)
app.use("/api/Robinlugo2",Robinlugo2Routes)
// app.use("api/Talcum",TalcumRoutes);
app.use("/api/hierarchy", hierarchyRoutes);
const startServer = async () => {
  try {
    await connectMySQL();
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error("Failed to connect to MySQL", err);
    process.exit(1);
  }
};

startServer();
  