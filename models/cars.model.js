import carSchema from "../schema/cars.schema.js";
import mongoose from "mongoose";

const carsDB = mongoose.connection.useDb("carswishlist")

const carsCollection = carsDB.model("car", carSchema);

export const fetchAllCarModels = async () => await carsCollection.find();

export const addNewCarModel = async (newCar) => await carsCollection.create(newCar);

export const fetchRequestedCar = async (requestedCarModel) => await carsCollection.findOne({ 
    carModel: { $regex: new RegExp(`^${requestedCarModel}$`, "i") }
    //* "i" in regex is used to remove case-sensitivity
});

// export const fetchCarModelsByBrand = async (brandName) => await carsCollection.find({ carBrand: { $regex: new RegExp(`^${brandName}$`, "i") } })
export const fetchCarModelsByBrand = async (brandName) => await carsCollection.find({ carBrand: { $regex: brandName, $options: "i" } })

export const updateRequestedCarModel = async (requestedCarModel, carUpdates) => await carsCollection.findByIdAndUpdate(requestedCarModel._id, {
$set : {
    carBrand: carUpdates.carBrand,
    carYear: carUpdates.carYear,
    carFuel: carUpdates.carFuel,
    isElectric: carUpdates.isElectric,
    carHP: carUpdates.carHP,
    carEngine: carUpdates.carEngine
},
    $push: { carFeatures: { $each: carUpdates.carFeatures } },
}, { new: true })

export const patchUpdateRequestedCarModel = async (requestedCarModel, carPatches) =>  await carsCollection.findByIdAndUpdate(requestedCarModel._id, {
    //! Not Required to use $set because of Mongoose
    carFuel: carPatches.carFuel,
    carHP: carPatches.carHP,
    $push: { carFeatures : { $each : carPatches.moreCarFeatures } }  
}, { new: true })

export const deleteRequestedCarModel = async(requestedCarModel) => await carsCollection.findByIdAndDelete(requestedCarModel._id)

export default carsCollection;