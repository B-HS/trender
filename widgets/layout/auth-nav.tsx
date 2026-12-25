'use client'

import { useLogout, useMe } from '@entities/auth/auth.client'
import { Button } from '@ui/button'
import { Bookmark, LogOut } from 'lucide-react'
import Link from 'next/link'

export const AuthNav = () => {
    const { data: me } = useMe()
    const logout = useLogout()

    if (!me?.user) return null

    return (
        <div className='flex items-center gap-1'>
            <Link href='/bookmarks' className='text-sm font-medium px-2 flex items-center gap-1'>
                <Bookmark className='size-4' />
                <span className='hidden sm:inline'>{me.user.username}</span>
            </Link>
            <Button variant='ghost' size='icon' aria-label='로그아웃' onClick={() => logout.mutate()}>
                <LogOut />
            </Button>
        </div>
    )
}
