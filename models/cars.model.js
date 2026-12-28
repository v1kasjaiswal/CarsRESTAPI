import carSchema from "../schema/cars.schema.js";
import mongoose from "mongoose";

const carsDB = mongoose.connection.useDb("carswishlist");
const carsCollection = carsDB.model("car", carSchema);

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export const fetchAllCarModels = async () => await carsCollection.find();

export const addNewCarModel = async (newCar) => await carsCollection.create(newCar);

export const fetchRequestedCar = async (requestedCarModel) =>
    await carsCollection.findOne({
        carModel: { $regex: new RegExp(`^${escapeRegex(requestedCarModel)}$`, "i") },
    });

export const fetchCarModelsByBrand = async (brandName) =>
    await carsCollection.find({
        carBrand: { $regex: escapeRegex(brandName), $options: "i" },
    });

export const updateRequestedCarModel = async (carId, carUpdates) =>
    await carsCollection.findByIdAndUpdate(
        carId,
        {
            $set: {
                carBrand: carUpdates.carBrand,
                carYear: carUpdates.carYear,
                carFeatures: carUpdates.carFeatures,
                carFuel: carUpdates.carFuel,
                isElectric: carUpdates.isElectric,
                carHP: carUpdates.carHP,
                carEngine: carUpdates.carEngine,
            },
        },
        { new: true, runValidators: true }
    );

export const patchUpdateRequestedCarModel = async (carId, carPatches) => {
    const { moreCarFeatures, ...fieldsToSet } = carPatches;
    const updateQuery = {};

    if (Object.keys(fieldsToSet).length > 0) {
        updateQuery.$set = fieldsToSet;
    }

    if (moreCarFeatures && moreCarFeatures.length > 0) {
        updateQuery.$push = { carFeatures: { $each: moreCarFeatures } };
    }

    return await carsCollection.findByIdAndUpdate(carId, updateQuery, {
        new: true,
        runValidators: true,
    });
};

export const deleteRequestedCarModel = async (carId) =>
    await carsCollection.findByIdAndDelete(carId);

export default carsCollection;
