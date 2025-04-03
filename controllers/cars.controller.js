import carsCollection from "../models/cars.model.js";
import * as carsModelHandler from "../models/cars.model.js"

// Get All Cars Data
export const getAllCars = async (req, res) => {
    try {
        const cars = await carsModelHandler.fetchAllCarModels();
        
        if (cars.length === 0) {
            return res.status(400).json({
                status: "Empty Collection",
                message: "Sorry!, Currently There are not Cars to Show!"
            })
        }
        
        res.json({
            status: "Car Collection",
            data: cars,
        });
    }
    catch (err) {
        res.status(500).json({
            status: 500,
            message: "Error: Something went Wrong, Internal Server Error!"
        })
    }
};

// Add New Car Data
// Currently Adding Static Data
export const addNewCar = async (req, res) => {
    try {
        const newCar = {
            carModel: req.body.carModel,
            carBrand: req.body.carBrand,
            carYear: req.body.carYear,
            carFeatures: req.body.carFeatures,
            carFuel: req.body.carFuel,
            isElectric: req.body.isElectric,
            carHP: req.body.carHP,
            carEngine: req.body.carEngine
        };
        
        const addedCar = await carsModelHandler.addNewCarModel(newCar)
        
        if (!addedCar) {
            return res.status(400).json({
                status: "Error",
                message: "Something went Wrong!"
            })
        }
        else {
            res.status(200).json({
                status: "Success",    
                data: addedCar,
            });
        }
    }
    catch (err) {
        res.status(500).json({
            status: 500,
            message: "Error: Something went Wrong, Internal Server Error!"
        })
    }
};

// Get a Car by Car Model
export const getCarByModel = async (req, res) => {
    try {
        const requestedCarModel = decodeURIComponent(req.params.carModel)
        
        //* Never Forget Adding await
        const selectedCar = await carsModelHandler.fetchRequestedCar(requestedCarModel)
        
        if (!selectedCar) {
            return res.status(404).json({
                status: 404,
                message: "Error: Requested Car Model Not Found",
            });
        }
        
        res.status(200).json({
            status: "Success",
            data: selectedCar
        });
    }
    catch (err) {
        res.status(500).json({
            status: 500,
            message: "Error: Something went Wrong, Internal Server Error!"
        })
    }
};

// Get All Cars by Brand Name
export const getCarsByBrand = async (req, res) => {
    try {
        const brandName = req.params.carBrand;
        
        const selectedBrandCars = await carsModelHandler.fetchCarModelsByBrand(brandName)
        
        if (selectedBrandCars.length === 0) {
            return res.status(404).json({
                status: 404,
                message: "Error: Cars of this Brand are currently Not Available!",
            });
        }

        res.status(200).json({
            status: "Success",
            data: selectedBrandCars
        })
    }
    catch (err) {
        res.status(500).json({
            status: 500,
            message: "Error: Something went Wrong, Internal Server Error!"
        })
    }
}

// .put() is used to send Update Request
// PUT is used to update an existing resource or create a new resource if it doesn’t exist //! (It Expects All Fields)
export const updateSelectedCar = async (req, res) => {
    try {
        const requestedCarModel = decodeURIComponent(req.params.carModel);
        
        const carModelToBeUpdated = await carsModelHandler.fetchRequestedCar(requestedCarModel)
        
        if (!carModelToBeUpdated) {
            return res.status(404).json({
                status: 404,
                message: "Error: Car Model Not Found!",
            });
        }

        const { carBrand, carYear, carFeatures, carFuel, isElectric, carHP, carEngine } = req.body
        
        if (!carBrand || !carYear || carFeatures.length === 0 || !carFuel || !carHP || !carEngine) {
            return res.status(400).json({
                status: 400,
                message: "All Fields are Mandatory!"
            })
        }
        
        const updatedCar = await carsModelHandler.updateRequestedCarModel(carModelToBeUpdated, req.body)
        
        res.status(200).json({
            status: "Success",
            data: updatedCar,
        });
    }
    catch (err) {
        res.status(500).json({
            status: 500,
            message: "Error: Something went Wrong, Internal Server Error!"
        })   
    }
}

// PATCH is used to update partial data of an existing resource 
export const patchSelectedCar = async (req, res) => {
    try {
        const requestedCarModel = decodeURIComponent(req.params.carModel)

        const carModelToBeUpdated = await carsModelHandler.fetchRequestedCar(requestedCarModel)
        
        if (!carModelToBeUpdated) {
            return res.status(404).json({
                status: 404,
                message: "Requested Car Model Not Found!"
            })
        }

        const { moreCarFeatures, carFuel, carHP } = req.body

        if (moreCarFeatures.length === 0 || !carFuel) {
            return res.status(400).json({
                status: 400,
                message: "All Fields are Mandatory!"
            })
        }

        const updatedCar = await carsModelHandler.patchUpdateRequestedCarModel(carModelToBeUpdated, req.body)

        if (!updatedCar) {
            return res.status(400).json({
                status: "Failed",
                message: "Requested Car Model can't updated due to some issues"
            })
        }

        res.status(200).json({
            status: "Success",
            data: updatedCar
        })
    }
    catch (err) {
        res.status(500).json({
            status: 500,
            message: "Error: Something went Wrong, Internal Server Error!"
        })
    }
}

export const deleteSelectedCar = async (req, res) => {
    try {
        const requestedCarModel = req.params.carModel

        const carModelToBeDeleted = await carsModelHandler.fetchRequestedCar(requestedCarModel)
        
        if (!carModelToBeDeleted) {
            return res.status(404).json({
                status: 404,
                message: "Requested Car Model is not Found!",
            });
        }

        const deletedCar = await carsModelHandler.deleteRequestedCarModel(carModelToBeDeleted)
        
        if (!deletedCar) {
            return res.status(400)
                .json({
                    status: "Failed",
                    message: "Requested Car Model can't be deleted due to some issues"
                })
        }

        res.status(200).json({
            status: 200,
            message: "Selected Car Deleted Successfully!",
        });
    }
    catch (err) {
        res.status(500).json({
            status: 500,
            message: "Error: Something went Wrong, Internal Server Error!"
        })   
    }
}

export const handleInvalidRequests = (req, res) => {
    res.json({
        status: 404,
        message: "Error: Page Not Found!",
    });
}
