"use client"
import { authClient } from "@/lib/auth-client"
import { REGISTER_FVALIDATION, RegisterValidationType } from "@/types/auth/auth.types"
import { zodResolver } from "@hookform/resolvers/zod"
import { Button } from "@repo/ui/components/button"
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@repo/ui/components/card"
import { Input } from "@repo/ui/components/input"
import { Label } from "@repo/ui/components/label"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useForm } from "react-hook-form"
import MaxWidth from "../MaxWidth"
import { toast } from "sonner"


const RegisterForm = () => {
    const router = useRouter()
    const { register, handleSubmit, formState: { errors }, reset } = useForm<RegisterValidationType>({
        resolver: zodResolver(REGISTER_FVALIDATION)
    })

    const onSubmit = async (data: RegisterValidationType) => {
        // Signing in the user
        try {
            await authClient.signUp.email({
                name: data.name,
                email: data.email,
                password: data.password,
                callbackURL: "http://localhost:3001"
            })
            toast.success("User registered successfully")
            router.push("/sign-in")
        } catch (error) {
            toast.error("Failed to register user")
        }
    }
    return (
        <MaxWidth className="w-full flex flex-col items-center justify-center gap-6">
            <h1 className="text-6xl font-extrabold text-primary">Bolt Shell </h1>
            <Card className="w-full max-w-sm">
                <CardHeader>
                    <CardTitle>Register for your account</CardTitle>
                    <CardDescription>
                        Enter your email below to register for your account
                    </CardDescription>
                    <CardAction>
                        <Button asChild variant="link">
                            <Link href={"/sign-in"}>Sign In</Link>
                        </Button>
                    </CardAction>
                </CardHeader>
                <form onSubmit={handleSubmit(onSubmit)}>
                    <CardContent>
                        <div className="flex flex-col gap-6">
                            <div className="grid gap-2">
                                <Label htmlFor="name">Name</Label>
                                <Input
                                    id="name"
                                    type="text"
                                    placeholder="John Doe"
                                    required
                                    {...register("name")}
                                />
                                {errors.name && <p className="text-red-500 text-sm">{errors.name.message}</p>}
                            </div>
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
                            <div className="grid gap-2">
                                <div className="flex items-center">
                                    <Label htmlFor="confirmPassword">Confirm Password</Label>
                                </div>
                                <Input id="confirmPassword" type="password" required {...register("confirmPassword")} />
                                {errors.confirmPassword && <p className="text-red-500 text-sm">{errors.confirmPassword.message}</p>}
                            </div>
                        </div>
                    </CardContent>
                    <CardFooter className="flex-col gap-2 mt-7">
                        <Button type="submit" className="w-full cursor-pointer  text-base font-semibold mb-2">
                            Register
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

export default RegisterForm