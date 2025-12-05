"use client"

import type React from "react"

import { useState } from "react"
import { CheckCircle2, Loader2 } from "lucide-react"
import emailjs from "@emailjs/browser"

interface FormData {
  fullName: string
  firstName: string
  dateOfBirth: string
  gender: string
  phone: string
  email: string
  location: string
  motivation: string
  availability: string[]
  activities: string[]
  otherActivity: string
}

export default function VolunteerFormContent() {
  const [formData, setFormData] = useState<FormData>({
    fullName: "",
    firstName: "",
    dateOfBirth: "",
    gender: "",
    phone: "",
    email: "",
    location: "",
    motivation: "",
    availability: [],
    activities: [],
    otherActivity: "",
  })

  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const availabilityOptions = [
    "Week-ends",
    "Jours de semaine",
    "Vacances scolaires",
    "Flexible"
  ]
  const activityOptions = [
    "Collecte de déchets",
    "Sensibilisation",
    "Communication/Médias",
    "Formation dans les écoles",
    "Logistique",
    "Photographie/Vidéographie",
    "Autre",
  ]

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }))
    }
  }

  const handleCheckboxChange = (value: string, type: "availability" | "activities") => {
    setFormData((prev) => {
      const currentArray = prev[type]
      return {
        ...prev,
        [type]: currentArray.includes(value) ? currentArray.filter((item) => item !== value) : [...currentArray, value],
      }
    })
  }

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.fullName.trim()) newErrors.fullName = "Le nom complet est requis"
    if (!formData.firstName.trim()) newErrors.firstName = "Le prénom est requis"
    if (!formData.dateOfBirth) newErrors.dateOfBirth = "La date de naissance est requise"
    if (!formData.phone.trim()) newErrors.phone = "Le numéro de téléphone est requis"
    if (!/^\d+$/.test(formData.phone.replace(/\s+/g, ""))) newErrors.phone = "Format de téléphone invalide"
    if (!formData.email.trim()) newErrors.email = "L'email est requis"
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = "Format d'email invalide"
    if (!formData.location.trim()) newErrors.location = "La localisation est requise"
    if (!formData.motivation.trim()) newErrors.motivation = "Veuillez nous dire pourquoi vous souhaitez devenir bénévole"
    if (formData.availability.length === 0) newErrors.availability = "Sélectionnez au moins une disponibilité"
    if (formData.activities.length === 0) newErrors.activities = "Sélectionnez au moins une activité"
    const otherActivityIndex = formData.activities.findIndex(a => a === "Autre" || a === "Other")
    if (otherActivityIndex !== -1 && !formData.otherActivity.trim()) {
      newErrors.otherActivity = "Veuillez préciser l'activité"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    setIsSubmitting(true)

    try {
      // Préparer les données pour EmailJS
      const templateParams = {
        to_email: formData.email,
        to_name: `${formData.firstName} ${formData.fullName}`,
        full_name: formData.fullName,
        first_name: formData.firstName,
        date_of_birth: formData.dateOfBirth,
        gender: formData.gender || "Non spécifié",
        phone: formData.phone,
        email: formData.email,
        location: formData.location,
        motivation: formData.motivation,
        availability: formData.availability.join(", "),
        activities: formData.activities.join(", ") + (formData.otherActivity ? ` (${formData.otherActivity})` : ""),
        reply_to: formData.email,
      }

      // Envoyer l'email de confirmation via EmailJS
      // Remplacez ces valeurs par vos identifiants EmailJS
      const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || ""
      const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || ""
      const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || ""

      if (serviceId && templateId && publicKey) {
        await emailjs.send(
          serviceId,
          templateId,
          templateParams,
          publicKey
        )
      } else {
        console.warn("EmailJS n'est pas configuré. Les variables d'environnement sont manquantes.")
      }

      setSubmitted(true)

      // Reset form after 5 seconds
      setTimeout(() => {
        setFormData({
          fullName: "",
          firstName: "",
          dateOfBirth: "",
          gender: "",
          phone: "",
          email: "",
          location: "",
          motivation: "",
          availability: [],
          activities: [],
          otherActivity: "",
        })
        setSubmitted(false)
      }, 5000)
    } catch (error) {
      console.error("Erreur lors de l'envoi de l'email:", error)
      // Afficher un message d'erreur à l'utilisateur
      setErrors({ submit: "Une erreur est survenue lors de l'envoi. Veuillez réessayer." })
    } finally {
      setIsSubmitting(false)
    }
  }

  if (submitted) {
    return (
      <div className="w-full max-w-2xl animate-fade-in-scale">
        <div className="rounded-3xl bg-card shadow-2xl p-8 md:p-12 text-center">
          <div className="flex justify-center mb-6">
            <CheckCircle2 className="w-20 h-20 text-accent animate-bounce" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Merci !</h2>
          <p className="text-lg text-muted-foreground mb-2">
            Votre candidature de bénévole a été reçue avec succès.
          </p>
          <p className="text-base text-muted-foreground">
            Un email de confirmation a été envoyé à{" "}
            <span className="font-semibold text-primary">{formData.email}</span>
          </p>
          <p className="text-sm text-muted-foreground mt-4">
            Nous examinerons votre candidature et vous contacterons bientôt.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="w-full max-w-2xl animate-fade-in-up">
      <div className="rounded-3xl bg-card/95 shadow-2xl p-8 md:p-12">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-primary mb-2">Rejoignez BLUE</h1>
          <p className="text-lg text-muted-foreground">Aidez-nous à lutter contre la pollution plastique en Côte d'Ivoire</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Personal Information Section */}
          <div className="space-y-4 pb-6 border-b border-border">
            <h2 className="text-xl font-semibold text-primary">Informations personnelles</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="stagger-item">
                <label className="block text-sm font-medium text-primary mb-2">
                  Nom complet <span className="text-accent">*</span>
                </label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-3 rounded-lg border-2 transition-colors ${
                    errors.fullName
                      ? "border-destructive focus:border-destructive"
                      : "border-border focus:border-accent"
                  } bg-background text-foreground focus:outline-none`}
                  placeholder="Entrez votre nom complet"
                />
                {errors.fullName && <p className="text-sm text-destructive mt-1">{errors.fullName}</p>}
              </div>

              <div className="stagger-item">
                <label className="block text-sm font-medium text-primary mb-2">
                  Prénom(s) <span className="text-accent">*</span>
                </label>
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-3 rounded-lg border-2 transition-colors ${
                    errors.firstName
                      ? "border-destructive focus:border-destructive"
                      : "border-border focus:border-accent"
                  } bg-background text-foreground focus:outline-none`}
                  placeholder="Votre prénom(s)"
                />
                {errors.firstName && <p className="text-sm text-destructive mt-1">{errors.firstName}</p>}
              </div>

              <div className="stagger-item">
                <label className="block text-sm font-medium text-primary mb-2">
                  Date de naissance <span className="text-accent">*</span>
                </label>
                <input
                  type="date"
                  name="dateOfBirth"
                  value={formData.dateOfBirth}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-3 rounded-lg border-2 transition-colors ${
                    errors.dateOfBirth
                      ? "border-destructive focus:border-destructive"
                      : "border-border focus:border-accent"
                  } bg-background text-foreground focus:outline-none`}
                />
                {errors.dateOfBirth && <p className="text-sm text-destructive mt-1">{errors.dateOfBirth}</p>}
              </div>

              <div className="stagger-item">
                <label className="block text-sm font-medium text-primary mb-2">Genre</label>
                <select
                  name="gender"
                  value={formData.gender}
                  onChange={(e) => setFormData((prev) => ({ ...prev, gender: e.target.value }))}
                  className="w-full px-4 py-3 rounded-lg border-2 border-border focus:border-accent bg-background text-foreground focus:outline-none transition-colors"
                >
                  <option value="">Sélectionner (Optionnel)</option>
                  <option value="male">Homme</option>
                  <option value="female">Femme</option>
                  <option value="other">Autre</option>
                  <option value="prefer-not">Je préfère ne pas le dire</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="stagger-item">
                <label className="block text-sm font-medium text-primary mb-2">
                  Numéro de téléphone (WhatsApp) <span className="text-accent">*</span>
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-3 rounded-lg border-2 transition-colors ${
                    errors.phone ? "border-destructive focus:border-destructive" : "border-border focus:border-accent"
                  } bg-background text-foreground focus:outline-none`}
                  placeholder="+225 XX XX XX XX"
                />
                {errors.phone && <p className="text-sm text-destructive mt-1">{errors.phone}</p>}
              </div>

              <div className="stagger-item">
                <label className="block text-sm font-medium text-primary mb-2">
                  Adresse email <span className="text-accent">*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-3 rounded-lg border-2 transition-colors ${
                    errors.email ? "border-destructive focus:border-destructive" : "border-border focus:border-accent"
                  } bg-background text-foreground focus:outline-none`}
                  placeholder="votre.email@exemple.com"
                />
                {errors.email && <p className="text-sm text-destructive mt-1">{errors.email}</p>}
              </div>
            </div>

            <div className="stagger-item">
              <label className="block text-sm font-medium text-primary mb-2">
                Localisation/Ville de résidence <span className="text-accent">*</span>
              </label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleInputChange}
                className={`w-full px-4 py-3 rounded-lg border-2 transition-colors ${
                  errors.location ? "border-destructive focus:border-destructive" : "border-border focus:border-accent"
                } bg-background text-foreground focus:outline-none`}
                placeholder="Ville ou région en Côte d'Ivoire"
              />
              {errors.location && <p className="text-sm text-destructive mt-1">{errors.location}</p>}
            </div>
          </div>

          {/* Motivation Section */}
          <div className="space-y-4 pb-6 border-b border-border stagger-item">
            <label className="block text-sm font-medium text-primary">
              Pourquoi souhaitez-vous devenir bénévole ? <span className="text-accent">*</span>
            </label>
            <textarea
              name="motivation"
              value={formData.motivation}
              onChange={handleInputChange}
              className={`w-full px-4 py-3 rounded-lg border-2 transition-colors ${
                errors.motivation ? "border-destructive focus:border-destructive" : "border-border focus:border-accent"
              } bg-background text-foreground focus:outline-none resize-none`}
              rows={4}
              placeholder="Partagez votre motivation pour rejoindre BLUE..."
            />
            {errors.motivation && <p className="text-sm text-destructive mt-1">{errors.motivation}</p>}
          </div>

          {/* Availability Section */}
          <div className="space-y-4 pb-6 border-b border-border stagger-item">
            <h3 className="text-lg font-semibold text-primary">
              Disponibilité <span className="text-accent">*</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {availabilityOptions.map((option) => (
                <label key={option} className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.availability.includes(option)}
                    onChange={() => handleCheckboxChange(option, "availability")}
                    className="w-5 h-5 rounded border-2 border-border bg-background accent-accent cursor-pointer"
                  />
                  <span className="text-foreground">{option}</span>
                </label>
              ))}
            </div>
            {errors.availability && <p className="text-sm text-destructive">{errors.availability}</p>}
          </div>

          {/* Activities Section */}
          <div className="space-y-4 pb-6 stagger-item">
            <h3 className="text-lg font-semibold text-primary">
              Type d'activités qui vous intéressent <span className="text-accent">*</span>
            </h3>
            <div className="space-y-3">
              {activityOptions.map((activity) => (
                <div key={activity}>
                  <label className="flex items-center space-x-3 cursor-pointer mb-3">
                    <input
                      type="checkbox"
                      checked={formData.activities.includes(activity)}
                      onChange={() => handleCheckboxChange(activity, "activities")}
                      className="w-5 h-5 rounded border-2 border-border bg-background accent-accent cursor-pointer"
                    />
                    <span className="text-foreground font-medium">{activity}</span>
                  </label>

                  {activity === "Autre" && formData.activities.includes("Autre") && (
                    <input
                      type="text"
                      value={formData.otherActivity}
                      onChange={(e) => setFormData((prev) => ({ ...prev, otherActivity: e.target.value }))}
                      placeholder="Veuillez préciser..."
                      className={`w-full px-4 py-2 rounded-lg border-2 ml-8 transition-colors ${
                        errors.otherActivity
                          ? "border-destructive focus:border-destructive"
                          : "border-border focus:border-accent"
                      } bg-background text-foreground focus:outline-none text-sm`}
                    />
                  )}
                </div>
              ))}
            </div>
            {errors.activities && <p className="text-sm text-destructive">{errors.activities}</p>}
            {errors.otherActivity && <p className="text-sm text-destructive">{errors.otherActivity}</p>}
          </div>

          {/* Error message for submit */}
          {errors.submit && (
            <div className="p-4 rounded-lg bg-destructive/10 border border-destructive">
              <p className="text-sm text-destructive">{errors.submit}</p>
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-4 px-6 bg-accent hover:bg-accent/90 text-accent-foreground font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl text-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>Envoi en cours...</span>
              </>
            ) : (
              "Rejoindre BLUE aujourd'hui"
            )}
          </button>

          <p className="text-center text-sm text-muted-foreground">
            Vos données sont sécurisées et ne seront utilisées qu'à des fins de bénévolat.
          </p>
        </form>
      </div>
    </div>
  )
}
