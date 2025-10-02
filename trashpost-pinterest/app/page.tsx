"use client"

import { useEffect, useState } from "react"
import { Header } from "@/components/header"
import { MasonryGrid } from "@/components/masonry-grid"
import { mockPins } from "@/lib/mock-data"
import { UploadDialog } from "@/components/upload-dialog"
import { useAuth } from "@/lib/auth-context"

export default function HomePage() {
  const { user } = useAuth()
  const [allPins, setAllPins] = useState(mockPins)

  useEffect(() => {
    // Load user-uploaded pins from localStorage and combine with mock data
    const userPins = JSON.parse(localStorage.getItem("trashpost-pins") || "[]")
    const filteredUserPins = userPins.filter((pin: any) => pin.title !== "something")
    const combinedPins = [...filteredUserPins, ...mockPins]
    setAllPins(combinedPins)
  }, [])

  const handleNewUpload = (newPin: any) => {
    setAllPins((prev) => [newPin, ...prev])
  }

  const handleDelete = (pinId: string) => {
    setAllPins((prev) => prev.filter(pin => pin.id !== pinId))
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h2 className="text-4xl font-bold text-balance mb-4">
            Welcome to the <span className="text-primary">chaos</span>
          </h2>
          <p className="text-lg text-muted-foreground text-pretty max-w-2xl mx-auto">
            Discover unconventional visual content, collect what speaks to your rebellious side, and share your own
            creative chaos with the world.
          </p>
        </div>

        <UploadDialog onUpload={handleNewUpload} />
        <MasonryGrid pins={allPins} currentUserId={user?.id} onDelete={handleDelete} />
      </main>
    </div>
  )
}
