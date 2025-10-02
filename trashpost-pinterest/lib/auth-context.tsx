"use client"

import { createContext, useContext, useState, useEffect, ReactNode } from "react"

export interface User {
  id: string
  username: string
  email?: string
  avatar?: string
}

interface AuthContextType {
  user: User | null
  loading: boolean
  login: (email: string, password: string) => Promise<boolean>
  logout: () => void
  updateUser: (userData: User) => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem("trashpost-user")
      if (storedUser) {
        setUser(JSON.parse(storedUser))
      }
    } catch (error) {
      console.error("Failed to parse user from localStorage", error)
    } finally {
      setLoading(false)
    }
  }, [])

  const login = async (email: string, password: string): Promise<boolean> => {
    // Validate demo credentials
    if (email === "demo@trashpost.com" && password === "demo123") {
      const demoUser: User = {
        id: "1",
        username: "demo",
        email: "demo@trashpost.com",
        avatar: "/placeholder-user.jpg"
      }
      localStorage.setItem("trashpost-user", JSON.stringify(demoUser))
      setUser(demoUser)
      return true
    }
    return false
  }

  const logout = () => {
    localStorage.removeItem("trashpost-user")
    setUser(null)
  }

  const updateUser = (userData: User) => {
    localStorage.setItem("trashpost-user", JSON.stringify(userData))
    setUser(userData)
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
