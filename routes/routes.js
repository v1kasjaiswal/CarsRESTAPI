import express from "express";
import * as carsDataHandler from "../controllers/cars.controller.js"

const router = express.Router();

router.get("/", (req, res) => {
  res.status(200).json({
    message: "Welcome to My Cars Wishlist Page",
  });
});

// Get All Cars Data //! Never Pass Function with Parenthesis otherwise it will call the function immediately
router.get("/get", carsDataHandler.getAllCars);

// Add New Car Data
// Currently Adding Static Data
//* req.body is used while adding data using POST Request
router.post("/add", carsDataHandler.addNewCar);

// Get a Car by ID
router.get("/get/:carModel", carsDataHandler.getCarByModel);

// Get a Car by Brand Name
router.get("/brand/:carBrand", carsDataHandler.getCarsByBrand);

// .put() is used to send Update Request
// PUT is used to update an existing resource or create a new resource if it doesn’t exist //! (It Expects All Fields)
router.put("/update/:carModel", carsDataHandler.updateSelectedCar);

// PATCH is used to update partial data of an existing resource 
router.patch("/year/:carModel", carsDataHandler.patchSelectedCar)

// DELETE is used to remove a resource from the server.
router.delete("/delete/:carModel", carsDataHandler.deleteSelectedCar);

// Handling Invalid Requests and Directing to 404.
router.use(carsDataHandler.handleInvalidRequests);

export default router;
