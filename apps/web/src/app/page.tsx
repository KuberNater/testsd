"use client";

import { Button } from '@repo/ui/components/button'
import { authClient } from '@/lib/auth-client'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

function Page() {
  const { data: session, isPending } = authClient.useSession()
  const router = useRouter()

  useEffect(() => {
    if (!isPending && !session) {
      router.push('/sign-in')
    }
  }, [isPending, session, router])

  const handleSignOut = async () => {
    await authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          router.push('/sign-in')
        },
      },
    })
  }

  if (isPending) {
    return (
      <div className="flex h-screen w-full items-center justify-center">
        <p>Loading...</p>
      </div>
    )
  }

  if (!session) {
    return null // Will redirect via useEffect
  }

  return (
    <div className='flex h-screen w-full flex-col items-center justify-center gap-6 bg-background dark:bg-zinc-950'>
      <h1 className="text-4xl font-bold tracking-tight text-foreground dark:text-white">Bolt Shell</h1>

      <div className="flex flex-col items-center gap-4 rounded-xl border bg-card p-6 shadow-sm dark:bg-zinc-900/50 dark:border-zinc-800">
        {session?.user?.image && (
          <img
            src={session.user.image}
            alt={session.user.name || "User"}
            className="h-20 w-20 rounded-full object-cover ring-2 ring-primary/20"
          />
        )}

        <div className="text-center">
          <p className="text-xl font-medium text-foreground dark:text-white">{session?.user?.name}</p>
          <p className="text-sm text-muted-foreground">{session?.user?.email}</p>
        </div>

        <Button
          onClick={handleSignOut}
          variant="destructive"
          className="w-full mt-2"
        >
          Sign Out
        </Button>
      </div>
    </div>
  )
}

export default Page