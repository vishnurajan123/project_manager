
import mongoose from "mongoose";
import dns from "dns";

// Set DNS servers to Google's public DNS to resolve querySrv ECONNREFUSED on some ISPs
dns.setServers(["8.8.8.8", "8.8.4.4"]);

export const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB Connected ✅');
    
  } catch (error) {
    console.log("MongoDB COnnection Error ⛔", error);
    process.exit(1);
  }
};

