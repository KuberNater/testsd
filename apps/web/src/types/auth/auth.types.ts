import { z } from "zod"

export const LOGIN_FVALIDATION = z.object({
    email: z.email("Invalid email address"),
    password: z.string("Password is required")
})

export const REGISTER_FVALIDATION = z.object({
    name: z.string("Name is required").min(1, "Name must be atleat 1 character long"),
    email: z.email("Invalid email address"),
    password: z.string("Password is required"),
    confirmPassword: z.string("Confirm password is required")
}).refine((data) => {
    return data.password === data.confirmPassword
}, {
    message: "Passwords do not match",
    path: ["confirmPassword"]
})

export type LoginValidationType = z.infer<typeof LOGIN_FVALIDATION>
export type RegisterValidationType = z.infer<typeof REGISTER_FVALIDATION>