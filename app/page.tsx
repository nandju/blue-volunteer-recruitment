import VolunteerRecruitmentForm from "@/components/volunteer-form"
import Footer from "@/components/footer"

export default function Page() {
  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-grow">
        <VolunteerRecruitmentForm />
      </main>
      <Footer />
    </div>
  )
}
