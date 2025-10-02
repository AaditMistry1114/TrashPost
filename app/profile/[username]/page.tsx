"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Header } from "@/components/header"
import { MasonryGrid } from "@/components/masonry-grid"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { mockPins, mockUsers, mockBoards } from "@/lib/mock-data"
import { useAuth } from "@/lib/auth-context"
import type { Pin, Board } from "@/lib/mock-data"
import type { User as AuthUser } from "@/lib/auth-context"

// Combine user types for flexibility
type ProfileUser = (AuthUser & { avatar?: string }) | (typeof mockUsers)[0]

export default function ProfilePage({ params }: { params: { username: string } }) {
  const { user: currentUser } = useAuth()
  const [user, setUser] = useState<ProfileUser | null>(null)
  const [userPins, setUserPins] = useState<Pin[]>([])
  const [userBoards, setUserBoards] = useState<Board[]>([])
  const [isCurrentUser, setIsCurrentUser] = useState(false)

  useEffect(() => {
    const username = params.username
    let foundUser: ProfileUser | null | undefined = null

    // Prioritize the currently logged-in user if it's their profile
    if (currentUser && currentUser.username === username) {
      foundUser = currentUser
      setIsCurrentUser(true)
    } else {
      // Otherwise, look in mock data
      foundUser = mockUsers.find((u) => u.username === username)
      setIsCurrentUser(false)
    }

    // Fix: If user is demo, set avatar to placeholder-user.jpg
    if (foundUser && foundUser.username === "demo" && !foundUser.avatar) {
      foundUser.avatar = "/placeholder-user.jpg"
    }

    setUser(foundUser || null)

    if (foundUser) {
      const userUploads = JSON.parse(localStorage.getItem("trashpost-pins") || "[]")
      const allPins = [...userUploads, ...mockPins]
      setUserPins(allPins.filter((pin) => pin.userId === foundUser!.id))
      setUserBoards(mockBoards.filter((board) => board.userId === foundUser!.id))
    }
  }, [params.username, currentUser])

  const handleDeletePin = (pinId: string) => {
    setUserPins((prevPins) => prevPins.filter((pin) => pin.id !== pinId))
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container mx-auto px-4 py-8 text-center">
          <p>User not found.</p>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="flex flex-col items-center mb-8">
          <Avatar className="h-24 w-24 mb-4">
            <AvatarImage src={user.avatar || "/placeholder-user.jpg"} alt={user.username} />
            <AvatarFallback className="text-3xl">{user.username.slice(0, 2).toUpperCase()}</AvatarFallback>
          </Avatar>
          <h1 className="text-4xl font-bold">{user.username}</h1>
          {isCurrentUser && (
            <Link href="/settings" className="mt-4">
              <Button variant="outline">Edit Profile</Button>
            </Link>
          )}
        </div>

        <div className="mb-12">
          <h2 className="text-2xl font-semibold mb-6">Boards</h2>
          {userBoards.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {userBoards.map((board) => (
                <Card key={board.id} className="overflow-hidden">
                  <CardContent className="p-0">
                    <img src={board.coverImageUrl} alt={board.name} className="w-full h-32 object-cover" />
                    <div className="p-4">
                      <h3 className="font-semibold truncate">{board.name}</h3>
                      <p className="text-sm text-muted-foreground">{board.pinCount} Pins</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground text-center">No boards yet.</p>
          )}
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-6">Uploads</h2>
          {userPins.length > 0 ? (
            <MasonryGrid
              pins={userPins}
              currentUserId={isCurrentUser ? currentUser?.id : undefined}
              onDelete={handleDeletePin}
            />
          ) : (
            <p className="text-muted-foreground text-center">No uploads yet.</p>
          )}
        </div>
      </main>
    </div>
  )
}
