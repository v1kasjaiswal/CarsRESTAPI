import express from "express";
import * as carsDataHandler from "../controllers/cars.controller.js";

const router = express.Router();

router.get("/", (req, res) => {
    res.status(200).json({
        message: "Welcome to My Cars Wishlist Page",
    });
});

router.get("/get", carsDataHandler.getAllCars);
router.post("/add", carsDataHandler.addNewCar);
router.get("/get/:carModel", carsDataHandler.getCarByModel);
router.get("/brand/:carBrand", carsDataHandler.getCarsByBrand);
router.put("/update/:carModel", carsDataHandler.updateSelectedCar);
router.patch("/update/:carModel", carsDataHandler.patchSelectedCar);
router.delete("/delete/:carModel", carsDataHandler.deleteSelectedCar);
router.use(carsDataHandler.handleInvalidRequests);

export default router;
