# <div align="center">**✨CARS REST API✨**
</div>

#### <div align="center">***- A Simple & Clean Cars Wishlist REST API 🚗***
</div>

<div align="justify">

CarsRESTAPI is a backend RESTful API built with Node.js, Express.js, and MongoDB (Mongoose) for managing a personal cars wishlist. It follows a clean layered architecture (Routes, Controllers, Models, and Schemas) with environment variable validation powered by Zod and containerization support via Docker. You can easily add, view, filter by brand or model, update, and delete car records using standard HTTP requests.

</div>

-----

### **// Features⚡**

- **Full CRUD Operations**: Add new cars, fetch all cars, update car specs (`PUT` / `PATCH`), and delete cars from your wishlist.
- **Search & Filter**: Look up a specific car by model name (case-insensitive) or filter cars by brand name.
- **Schema & Request Validation**: Validates request payloads with Zod and enforces field types, required attributes, year bounds (`1886` to current year), and unique car models via Mongoose schemas.
- **Environment Validation**: Validates `PORT` and `DATABASE_URI` at startup using Zod.
- **Docker Ready**: Includes a `Dockerfile` and `.dockerignore` for quick containerized deployment.

---

### **// Project Structure 🪨**

- **`app.js`**: Entry point of the application; connects to MongoDB, registers `express.json()` middleware, mounts routes, and starts the HTTP server.
- **`env.js`**: Validates required environment variables (`PORT`, `DATABASE_URI`) using Zod.
- **`database/cars.db.js`**: Handles the MongoDB connection via Mongoose.
- **`schema/cars.schema.js`**: Defines the Mongoose schema (`carSchema`) with validation rules, defaults, and timestamps.
- **`schema/cars.validation.js`**: Defines Zod request-body schemas for creating, replacing (`PUT`), and partially updating (`PATCH`) cars.
- **`models/cars.model.js`**: Connects to the `carswishlist` database (`car` collection) and wraps all Mongoose database queries.
- **`controllers/cars.controller.js`**: Contains request handlers, input checks, error handling, and JSON responses for each endpoint.
- **`routes/routes.js`**: Maps HTTP endpoints to their corresponding controller functions and handles 404 fallback routes.
- **`Dockerfile`**: Defines the container image using `node:lts`.

**Request Workflow:** `Client Request` ➔ `app.js` ➔ `routes.js` ➔ `cars.controller.js` ➔ `cars.model.js` ➔ `MongoDB`

---

### **// Libraries and Dependencies 🤖**

- **Node.js**: JavaScript runtime environment (ES Modules enabled).
- **Express (`^5.1.0`)**: Minimal and flexible web framework for building REST APIs.
- **Mongoose (`^8.13.1`)**: MongoDB object modeling (ODM) for schema definition and database queries.
- **Zod (`^3.24.2`)**: TypeScript-first schema validation used for checking environment variables and request payloads.
- **Docker**: Container platform for packaging and running the API consistently.

---

### **// Installation 📲**

#### 1. Clone the repository
```bash
# Clone the repository
git clone https://github.com/v1kasjaiswal/CarsRESTAPI.git

# Change the directory
cd CarsRESTAPI
```

#### 2. Install dependencies
```bash
npm install
```

#### 3. Configure environment variables
Create a `.env` file in the root directory (refer to `.env.example`):
```env
DATABASE_URI=your_mongodb_connection_string
PORT=3000
```

#### 4. Run the server
```bash
# Development mode (auto-reloads on file changes)
npm run dev

# Production mode (requires env vars set in environment)
npm start
```
*(Requires Node.js v20.6+ for built-in `--watch` and `--env-file` support.)*

#### Optional: Run with Docker
```bash
# Build the Docker image
docker build -t cars-rest-api .

# Run the container with your .env file
docker run -p 3000:3000 --env-file .env cars-rest-api
```

Once running, visit `http://localhost:3000/` to verify the server responds with:
```json
{
  "message": "Welcome to My Cars Wishlist Page"
}
```

---

### **// API Endpoints & Usage 🚀**

| Method | Endpoint | Description |
| :---: | :--- | :--- |
| `GET` | `/` | Welcome / health check message |
| `GET` | `/get` | Fetch all cars in the wishlist |
| `GET` | `/get/:carModel` | Fetch a single car by model name (case-insensitive) |
| `GET` | `/brand/:carBrand` | Fetch all cars matching a brand name (case-insensitive) |
| `POST` | `/add` | Add a new car to the wishlist |
| `PUT` | `/update/:carModel` | Replace all updatable fields of an existing car |
| `PATCH` | `/update/:carModel` | Partially update any car fields or append `moreCarFeatures` |
| `DELETE` | `/delete/:carModel` | Remove a car by model name |

#### Example: Add a Car (`POST /add`)
```json
{
  "carModel": "Mustang GT",
  "carBrand": "Ford",
  "carYear": 2024,
  "carFeatures": ["V8 Engine", "Active Exhaust", "Launch Control"],
  "carFuel": "Petrol",
  "isElectric": false,
  "carHP": 480,
  "carEngine": "5.0L Ti-VCT V8"
}
```

#### Example: Partial Update (`PATCH /update/Mustang%20GT`)
```json
{
  "carFuel": "Petrol",
  "carHP": 500,
  "moreCarFeatures": ["Track Pack"]
}
```

---

### **// License 📜**

This project is licensed under the MIT License - see the [LICENSE](/LICENSE) file for details.

---

### **// Learning Purpose & Support 💖**

This is a learning project built for understanding REST APIs and backend development. If you find it helpful, please consider giving it a ⭐. Thanks! 🚀

---

<div align="center">
Made with 💖 by Vikas Jaiswal
</div>
