"use client"

import { useEffect, useState } from "react"
import Header from "@/components/header"
import HeroSection from "@/components/hero-section"
import CourseGrid from "@/components/course-grid"
import Footer from "@/components/footer"

interface Course {
  title: string
  imageUrl: string
  shortUrl: string
  description: string
}

export default function Home() {
  const [courses, setCourses] = useState<Course[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        setLoading(true)
        // Fetch dari API eksternal
        const response = await fetch("https://courspora.my.id/api/course?page=1")
        const data = await response.json()

        const coursesData = data.Course || []
        const formattedCourses = coursesData
          .filter((c: any) => !c.isExpired)
          .slice(0, 12)
          .map((c: any) => ({
            title: c.title || "Untitled Course",
            imageUrl: c.imageUrl || "/online-learning-platform.png",
            shortUrl: c.enrollUrl || "#",
            description: c.description || "Explore this amazing course",
          }))

        setCourses(formattedCourses)
      } catch (err) {
        console.error("Error fetching courses:", err)
        setError("Failed to load courses")
        // Fallback dengan dummy data
        setCourses([
          {
            title: "Web Development Fundamentals",
            imageUrl: "/web-development-concept.png",
            shortUrl: "#",
            description: "Learn the basics of HTML, CSS, and JavaScript",
          },
          {
            title: "Advanced React Patterns",
            imageUrl: "/react-programming.png",
            shortUrl: "#",
            description: "Master advanced React concepts and patterns",
          },
          {
            title: "UI/UX Design Principles",
            imageUrl: "/abstract-design-interface.png",
            shortUrl: "#",
            description: "Create beautiful and user-friendly interfaces",
          },
          {
            title: "Full Stack Development",
            imageUrl: "/full-stack-development.png",
            shortUrl: "#",
            description: "Build complete web applications from frontend to backend",
          },
          {
            title: "Mobile App Development",
            imageUrl: "/mobile-app-showcase.png",
            shortUrl: "#",
            description: "Create native and cross-platform mobile applications",
          },
          {
            title: "Data Science Essentials",
            imageUrl: "/data-science-concept.png",
            shortUrl: "#",
            description: "Learn data analysis and machine learning basics",
          },
        ])
      } finally {
        setLoading(false)
      }
    }

    fetchCourses()
  }, [])

  return (
    <main className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <CourseGrid courses={courses} loading={loading} error={error} />
      <Footer />
    </main>
  )
}
