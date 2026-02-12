import { z } from "zod"

export const LOGIN_FVALIDATION = z.object({
    email: z.email("Invalid email address"),
    password: z.string("Password is required")
})

export type LoginValidationType = z.infer<typeof LOGIN_FVALIDATION>