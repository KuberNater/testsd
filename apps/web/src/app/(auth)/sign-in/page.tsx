"use client";
import LoginForm from '@/components/auth/login-form'
import { authClient } from '@/lib/auth-client'
import { useRouter } from 'next/navigation'
import React, { useEffect } from 'react'

const Page = () => {
    const { data: session } = authClient.useSession()
    const router = useRouter()

    useEffect(() => {
        if (session) {
            router.push('/')
        }
    }, [session, router])

    return (
        <LoginForm />
    )
}

export default Page