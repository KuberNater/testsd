"use client"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { authClient } from "@/lib/auth-client"
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@repo/ui/components/card"
import { Button } from "@repo/ui/components/button"
import { Label } from "@repo/ui/components/label"
import { Input } from "@repo/ui/components/input"
import MaxWidth from "../MaxWidth"
import { useForm } from "react-hook-form"
import { LOGIN_FVALIDATION, LoginValidationType } from "@/types/auth/auth.types"
import { zodResolver } from "@hookform/resolvers/zod"
import Link from "next/link"
import { toast } from "sonner"


const LoginForm = () => {
    const router = useRouter()
    const { register, handleSubmit, formState: { errors }, watch, reset } = useForm<LoginValidationType>({
        resolver: zodResolver(LOGIN_FVALIDATION)
    })

    const onSubmit = (data: LoginValidationType) => {
        // Signing in the user
        try {
            authClient.signIn.email({
                email: data.email,
                password: data.password,
                callbackURL: "http://localhost:3001"
            })
            toast.success("User logged in successfully")
            router.push("/")
        } catch (error) {
            toast.error("Failed to login user")
        }
    }
    return (
        <MaxWidth className="w-full flex flex-col items-center justify-center gap-6">
            <h1 className="text-6xl font-extrabold text-primary">Bolt Shell </h1>
            <Card className="w-full max-w-sm">
                <CardHeader>
                    <CardTitle>Login to your account</CardTitle>
                    <CardDescription>
                        Enter your email below to login to your account
                    </CardDescription>
                    <CardAction>
                        <Button asChild variant="link">
                            <Link href={"/sign-up"}>Sign Up</Link>
                        </Button>
                    </CardAction>
                </CardHeader>
                <form onSubmit={handleSubmit(onSubmit)}>
                    <CardContent>
                        <div className="flex flex-col gap-6">
                            <div className="grid gap-2">
                                <Label htmlFor="email">Email</Label>
                                <Input
                                    id="email"
                                    type="email"
                                    placeholder="m@example.com"
                                    required
                                    {...register("email")}
                                />
                                {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}
                            </div>
                            <div className="grid gap-2">
                                <div className="flex items-center">
                                    <Label htmlFor="password">Password</Label>
                                </div>
                                <Input id="password" type="password" required {...register("password")} />
                                {errors.password && <p className="text-red-500 text-sm">{errors.password.message}</p>}
                            </div>
                        </div>
                    </CardContent>
                    <CardFooter className="flex-col gap-2 mt-7">
                        <Button type="submit" className="w-full cursor-pointer  text-base font-semibold mb-2">
                            Login
                        </Button>
                        <Button
                            onClick={() => {
                                authClient.signIn.social({
                                    provider: "github",
                                    callbackURL: "http://localhost:3001"
                                })
                            }}
                            variant="outline" type="button" className="w-full cursor-pointer flex items-center justify-center gap-2">
                            Continue with Github
                        </Button>
                    </CardFooter>
                </form>
            </Card>

        </MaxWidth>

    )
}

export default LoginForm