import { z } from "zod";

const currentYear = () => new Date().getFullYear();

export const createCarSchema = z.object({
    carModel: z.string().trim().min(1, "carModel is required").max(100),
    carBrand: z.string().trim().min(1, "carBrand is required").max(100),
    carYear: z.coerce.number().int().min(1886).max(currentYear()),
    carFeatures: z.array(z.string().trim().min(1)).min(1, "At least one feature is required"),
    carFuel: z.string().trim().min(1).default("Diesel"),
    isElectric: z.boolean().default(false),
    carHP: z.coerce.number().positive("carHP must be greater than 0"),
    carEngine: z.string().trim().min(1).max(100).default("Turbocharged"),
});

export const updateCarSchema = z.object({
    carBrand: z.string().trim().min(1, "carBrand is required").max(100),
    carYear: z.coerce.number().int().min(1886).max(currentYear()),
    carFeatures: z.array(z.string().trim().min(1)).min(1, "At least one feature is required"),
    carFuel: z.string().trim().min(1, "carFuel is required"),
    isElectric: z.boolean(),
    carHP: z.coerce.number().positive("carHP must be greater than 0"),
    carEngine: z.string().trim().min(1, "carEngine is required").max(100),
});

export const patchCarSchema = z
    .object({
        carBrand: z.string().trim().min(1).max(100).optional(),
        carYear: z.coerce.number().int().min(1886).max(currentYear()).optional(),
        carFeatures: z.array(z.string().trim().min(1)).min(1).optional(),
        moreCarFeatures: z.array(z.string().trim().min(1)).min(1).optional(),
        carFuel: z.string().trim().min(1).optional(),
        isElectric: z.boolean().optional(),
        carHP: z.coerce.number().positive("carHP must be greater than 0").optional(),
        carEngine: z.string().trim().min(1).max(100).optional(),
    })
    .refine((data) => Object.keys(data).length > 0, {
        message: "At least one field must be provided for partial update",
    });
