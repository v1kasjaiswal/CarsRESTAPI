import mongoose from "mongoose";
import essentialsCredentials from "../env.js";

const connectDB = async () => {
    await mongoose.connect(essentialsCredentials.DATABASE_URI)
    .then(()=> {
        console.log("Database Connected")
    })
    .catch((err) => {
        console.log(err)
    })
};

export default connectDB;