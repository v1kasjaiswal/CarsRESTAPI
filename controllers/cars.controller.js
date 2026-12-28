import * as carsModelHandler from "../models/cars.model.js";
import {
    createCarSchema,
    patchCarSchema,
    updateCarSchema,
} from "../schema/cars.validation.js";

const handleControllerError = (res, err) => {
    if (err?.code === 11000) {
        return res.status(409).json({
            status: 409,
            message: "Error: A car with this carModel already exists!",
        });
    }

    if (err?.name === "ValidationError") {
        return res.status(400).json({
            status: 400,
            message: err.message,
        });
    }

    return res.status(500).json({
        status: 500,
        message: "Error: Something went Wrong, Internal Server Error!",
    });
};

export const getAllCars = async (req, res) => {
    try {
        const cars = await carsModelHandler.fetchAllCarModels();

        return res.status(200).json({
            status: "Car Collection",
            count: cars.length,
            data: cars,
        });
    } catch (err) {
        return handleControllerError(res, err);
    }
};

export const addNewCar = async (req, res) => {
    try {
        const parsed = createCarSchema.safeParse(req.body);
        if (!parsed.success) {
            return res.status(400).json({
                status: 400,
                message: "Invalid request payload",
                errors: parsed.error.flatten().fieldErrors,
            });
        }

        const addedCar = await carsModelHandler.addNewCarModel(parsed.data);

        return res.status(201).json({
            status: "Success",
            data: addedCar,
        });
    } catch (err) {
        return handleControllerError(res, err);
    }
};

export const getCarByModel = async (req, res) => {
    try {
        const selectedCar = await carsModelHandler.fetchRequestedCar(req.params.carModel);

        if (!selectedCar) {
            return res.status(404).json({
                status: 404,
                message: "Error: Requested Car Model Not Found",
            });
        }

        return res.status(200).json({
            status: "Success",
            data: selectedCar,
        });
    } catch (err) {
        return handleControllerError(res, err);
    }
};

export const getCarsByBrand = async (req, res) => {
    try {
        const selectedBrandCars = await carsModelHandler.fetchCarModelsByBrand(
            req.params.carBrand
        );

        if (selectedBrandCars.length === 0) {
            return res.status(404).json({
                status: 404,
                message: "Error: Cars of this Brand are currently Not Available!",
            });
        }

        return res.status(200).json({
            status: "Success",
            data: selectedBrandCars,
        });
    } catch (err) {
        return handleControllerError(res, err);
    }
};

export const updateSelectedCar = async (req, res) => {
    try {
        const carModelToBeUpdated = await carsModelHandler.fetchRequestedCar(
            req.params.carModel
        );

        if (!carModelToBeUpdated) {
            return res.status(404).json({
                status: 404,
                message: "Error: Car Model Not Found!",
            });
        }

        const parsed = updateCarSchema.safeParse(req.body);
        if (!parsed.success) {
            return res.status(400).json({
                status: 400,
                message: "All fields are mandatory and must be valid!",
                errors: parsed.error.flatten().fieldErrors,
            });
        }

        const updatedCar = await carsModelHandler.updateRequestedCarModel(
            carModelToBeUpdated._id,
            parsed.data
        );

        return res.status(200).json({
            status: "Success",
            data: updatedCar,
        });
    } catch (err) {
        return handleControllerError(res, err);
    }
};

export const patchSelectedCar = async (req, res) => {
    try {
        const carModelToBeUpdated = await carsModelHandler.fetchRequestedCar(
            req.params.carModel
        );

        if (!carModelToBeUpdated) {
            return res.status(404).json({
                status: 404,
                message: "Requested Car Model Not Found!",
            });
        }

        const parsed = patchCarSchema.safeParse(req.body);
        if (!parsed.success) {
            return res.status(400).json({
                status: 400,
                message: "Invalid partial update payload",
                errors: parsed.error.flatten(),
            });
        }

        const updatedCar = await carsModelHandler.patchUpdateRequestedCarModel(
            carModelToBeUpdated._id,
            parsed.data
        );

        if (!updatedCar) {
            return res.status(404).json({
                status: 404,
                message: "Requested Car Model Not Found!",
            });
        }

        return res.status(200).json({
            status: "Success",
            data: updatedCar,
        });
    } catch (err) {
        return handleControllerError(res, err);
    }
};

export const deleteSelectedCar = async (req, res) => {
    try {
        const carModelToBeDeleted = await carsModelHandler.fetchRequestedCar(
            req.params.carModel
        );

        if (!carModelToBeDeleted) {
            return res.status(404).json({
                status: 404,
                message: "Requested Car Model is not Found!",
            });
        }

        const deletedCar = await carsModelHandler.deleteRequestedCarModel(
            carModelToBeDeleted._id
        );

        if (!deletedCar) {
            return res.status(404).json({
                status: 404,
                message: "Requested Car Model is not Found!",
            });
        }

        return res.status(200).json({
            status: 200,
            message: "Selected Car Deleted Successfully!",
        });
    } catch (err) {
        return handleControllerError(res, err);
    }
};

export const handleInvalidRequests = (req, res) => {
    return res.status(404).json({
        status: 404,
        message: "Error: Page Not Found!",
    });
};
