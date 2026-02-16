"use client";
import RegisterForm from '@/components/auth/register-form'
import { authClient } from '@/lib/auth-client'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

const Page = () => {
    const { data: session } = authClient.useSession()
    const router = useRouter()

    useEffect(() => {
        if (session) {
            router.push('/')
        }
    }, [session, router])

    return (
        <RegisterForm />
    )
}

export default Page