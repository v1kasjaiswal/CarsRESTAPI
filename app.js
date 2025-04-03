import express from "express";
import router  from "./routes/routes.js";
import connectDB from "./database/cars.db.js";
import essentialCredentials from "./env.js";

const app = express();

// Initializing Database using Mongoose
await connectDB();

//* express.json() is a built-in middleware function that parses incoming JSON requests and makes parsed data available in req.body
//* When a client sends a request with a Content-Type: application/json header, this middleware intercepts the request body.
//* It parses the JSON data and attaches it to req.body and if the JSON is invalid, it automatically sends a 400 Bad Request response.
app.use(express.json());

app.use("/", router)

app.listen(essentialCredentials.PORT, () => {
    console.log(`Server Started Running on PORT: ${essentialCredentials.PORT}`)
});