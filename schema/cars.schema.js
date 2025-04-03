import mongoose from "mongoose";

const carSchema = new mongoose.Schema({
    carModel: { type: String, required: true, trim: true, maxLength: 100, minLength: 1, unique: true },
    carBrand: { type: String, required: true, trim: true, maxLength: 100, minLength: 1 },
    carYear: { type: Number, required: true, min: 1886, max: new Date().getFullYear() },
    carFeatures: { type: [String], required: true },
    carFuel: { type: String, required: true, default: "Diesel"},
    isElectric: { type: Boolean, required: true, default: false },
    carHP: { type: Number, required: true },
    carEngine: { type: String, required: true, trim: true, maxLength: 100, minLength: 1, default: "Turbocharged" }
}, {
    timestamps: true
})

export default carSchema;