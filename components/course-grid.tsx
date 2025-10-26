"use client"

import CourseCard from "./course-card"
import { Loader2 } from "lucide-react"

interface Course {
  title: string
  imageUrl: string
  shortUrl: string
  description: string
}

interface CourseGridProps {
  courses: Course[]
  loading: boolean
  error: string | null
}

export default function CourseGrid({ courses, loading, error }: CourseGridProps) {
  return (
    <section className="py-20 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Featured <span className="text-primary">Courses</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore our curated selection of premium courses designed to help you master new skills and advance your
            career.
          </p>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex justify-center items-center py-20">
            <div className="flex flex-col items-center gap-4">
              <Loader2 className="w-12 h-12 text-primary animate-spin" />
              <p className="text-muted-foreground">Loading courses...</p>
            </div>
          </div>
        )}

        {/* Error State */}
        {error && !loading && (
          <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-6 text-center">
            <p className="text-destructive font-medium">{error}</p>
            <p className="text-muted-foreground mt-2">Showing sample courses instead</p>
          </div>
        )}

        {/* Course Grid */}
        {!loading && courses.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {courses.map((course, index) => (
              <CourseCard key={index} course={course} />
            ))}
          </div>
        )}

        {/* Empty State */}
        {!loading && courses.length === 0 && !error && (
          <div className="text-center py-20">
            <p className="text-muted-foreground text-lg">No courses available at the moment</p>
          </div>
        )}
      </div>
    </section>
  )
}
