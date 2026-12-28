import mongoose from "mongoose";
import essentialCredentials from "../env.js";

const connectDB = async () => {
    try {
        await mongoose.connect(essentialCredentials.DATABASE_URI);
        console.log("Database Connected");
    } catch (err) {
        console.error("Database Connection Failed:", err.message);
        process.exit(1);
    }
};

export default connectDB;
