"use client"

import type React from "react"

import { useEffect, useState } from "react"

interface LoadingWrapperProps {
  children: React.ReactNode
  delay?: number
}

export default function LoadingWrapper({ children, delay = 1200 }: LoadingWrapperProps) {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoaded(true)
    }, delay)

    return () => clearTimeout(timer)
  }, [delay])

  return (
    <div className="relative w-full">
      {!isLoaded && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-background">
          {/* Loading skeleton elements */}
          <div className="w-full max-w-2xl space-y-6 px-4">
            <div className="space-y-4">
              <div className="skeleton h-8 w-3/4 rounded-lg" />
              <div className="skeleton h-4 w-full rounded-lg" />
              <div className="skeleton h-4 w-2/3 rounded-lg" />
            </div>
            <div className="space-y-4">
              <div className="skeleton h-12 w-full rounded-lg" />
              <div className="skeleton h-12 w-full rounded-lg" />
              <div className="skeleton h-12 w-full rounded-lg" />
            </div>
            <div className="skeleton h-14 w-full rounded-lg" />
          </div>
        </div>
      )}

      <div className={`transition-opacity duration-500 ${isLoaded ? "opacity-100" : "opacity-0"}`}>{children}</div>
    </div>
  )
}
