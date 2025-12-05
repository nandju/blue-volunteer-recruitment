"use client"
import LoadingWrapper from "./loading-wrapper"
import AnimatedBackground from "./animated-background"
import VolunteerFormContent from "./volunteer-form-content"
import BackgroundInfiniteGallery from "./InfiniteGallery/Background-InfiniteGallery"

export default function VolunteerRecruitmentForm() {
  return (
    <LoadingWrapper delay={1000}>
      <div className="relative min-h-screen w-full overflow-hidden">
        
        {/* Background - properly positioned behind */}
        <div className="absolute inset-0 z-0">
          <BackgroundInfiniteGallery />
        </div>

        {/* Content (always above background) */}
        <div className="relative z-10 flex items-center justify-center min-h-screen px-4 py-8">
          <VolunteerFormContent />
        </div>

      </div>
    </LoadingWrapper>
  )
}
