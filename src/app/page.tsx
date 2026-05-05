"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactText from '@/components/sections/contact/ContactText';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import FeatureBento from '@/components/sections/feature/FeatureBento';
import FooterBase from '@/components/sections/footer/FooterBase';
import HeroBillboardGallery from '@/components/sections/hero/HeroBillboardGallery';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import TestimonialCardOne from '@/components/sections/testimonial/TestimonialCardOne';
import TextAbout from '@/components/sections/about/TextAbout';
import { Activity, Heart, Search, UserCheck, Users } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="shift-hover"
        defaultTextAnimation="reveal-blur"
        borderRadius="rounded"
        contentWidth="small"
        sizing="mediumSizeLargeTitles"
        background="none"
        cardStyle="soft-shadow"
        primaryButtonStyle="gradient"
        secondaryButtonStyle="solid"
        headingFontWeight="semibold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Services",
          id: "services",
        },
        {
          name: "Testimonials",
          id: "testimonials",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Metro Poly Clinic"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardGallery
      background={{
        variant: "radial-gradient",
      }}
      title="Trusted Care for Your Family"
      description="Providing expert medical care in the heart of Bengaluru. Metro Poly Clinic (ಮೆಟ್ರೋ ಪಾಲಿ ಕ್ಲಿನಿಕ್) is committed to your health and well-being."
      mediaItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/holes-with-tensioners_1127-2026.jpg?_wi=1",
          imageAlt: "Luxurious Clinic Interior",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/female-medical-assistant-performs-posture-assessment-old-man_482257-122730.jpg?_wi=1",
          imageAlt: "Compassionate Medical Care",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/diverse-medical-team-working-hospital-reception-desk-helping-patients-with-checkup-appointments-report-papers-nurse-receptionist-sitting-registration-counter-facility-lobby_482257-51281.jpg?_wi=1",
          imageAlt: "Professional Diagnostic Facility",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/doctors-nurse-interacting-with-each-other_107420-84775.jpg",
          imageAlt: "Doctors and nurse interacting with each other",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/building-with-modern-design_1127-2284.jpg",
          imageAlt: "Building with modern design",
        },
      ]}
      mediaAnimation="blur-reveal"
      buttons={[
        {
          text: "Book Appointment",
          href: "#contact",
        },
        {
          text: "Our Services",
          href: "#services",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TextAbout
      useInvertedBackground={false}
      title="Dedicated to Excellence in Healthcare"
      tag="About Us"
    />
  </div>

  <div id="services" data-section="services">
      <FeatureBento
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          title: "General Consultation",
          description: "Expert guidance for your health concerns.",
          bentoComponent: "reveal-icon",
          icon: Activity,
          imageSrc: "http://img.b2bpic.net/free-photo/white-business-center-with-beautiful-textures-unique-design-with-interior-staircases_181624-5474.jpg",
          imageAlt: "White business center with beautiful textures and a unique design with interior staircases",
        },
        {
          title: "Diagnostic Care",
          description: "Accurate testing and evaluation.",
          bentoComponent: "reveal-icon",
          icon: Search,
          imageSrc: "http://img.b2bpic.net/free-photo/holes-with-tensioners_1127-2026.jpg?_wi=2",
          imageAlt: "White business center with beautiful textures and a unique design with interior staircases",
        },
        {
          title: "Outpatient Support",
          description: "Seamless care delivery for families.",
          bentoComponent: "reveal-icon",
          icon: UserCheck,
          imageSrc: "http://img.b2bpic.net/free-photo/female-medical-assistant-performs-posture-assessment-old-man_482257-122730.jpg?_wi=2",
          imageAlt: "White business center with beautiful textures and a unique design with interior staircases",
        },
        {
          title: "Wellness Screening",
          description: "Preventive checkups for a healthy life.",
          bentoComponent: "reveal-icon",
          icon: Heart,
          imageSrc: "http://img.b2bpic.net/free-photo/diverse-medical-team-working-hospital-reception-desk-helping-patients-with-checkup-appointments-report-papers-nurse-receptionist-sitting-registration-counter-facility-lobby_482257-51281.jpg?_wi=2",
          imageAlt: "White business center with beautiful textures and a unique design with interior staircases",
        },
        {
          title: "Pediatric Care",
          description: "Gentle specialized care for children.",
          bentoComponent: "reveal-icon",
          icon: Users,
          imageSrc: "http://img.b2bpic.net/free-photo/happy-mature-doctor-his-female-patient-shaking-hands-after-medical-appointment-clinic_637285-421.jpg?_wi=1",
          imageAlt: "White business center with beautiful textures and a unique design with interior staircases",
        },
      ]}
      title="Comprehensive Medical Services"
      description="Professional care tailored to your health needs."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardOne
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Ananya Rao",
          role: "Patient",
          company: "Bengaluru",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/happy-mature-doctor-his-female-patient-shaking-hands-after-medical-appointment-clinic_637285-421.jpg?_wi=2",
        },
        {
          id: "2",
          name: "Vikram Singh",
          role: "Patient",
          company: "Bengaluru",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-female-patient-writing-medical-file_107420-73985.jpg",
        },
        {
          id: "3",
          name: "Sunita K.",
          role: "Patient",
          company: "Bengaluru",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-male-doctor-with-uniform-using-laptop-cabinet-working-checkup-appointments-desk-health-specialist-with-stethoscope-helping-with-prescription-medicine-treatment_482257-39448.jpg",
        },
        {
          id: "4",
          name: "Rahul Mehta",
          role: "Patient",
          company: "Bengaluru",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/cheerful-doctor-speaking-with-patient_23-2147896697.jpg",
        },
        {
          id: "5",
          name: "Priya V.",
          role: "Patient",
          company: "Bengaluru",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/female-nurse-patients-reviewing-diagnostic-results-medical-office_482257-122801.jpg",
        },
      ]}
      title="Patient Trust & Excellence"
      description="Rated 5.0 for quality care and compassion."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitText
      useInvertedBackground={false}
      faqs={[
        {
          id: "q1",
          title: "Where is the clinic located?",
          content: "We are at 64, Bazaar St, near the Police Station and Infant Jesus Church in Vannarpet, Neelasandra, Bengaluru.",
        },
        {
          id: "q2",
          title: "How can I book an appointment?",
          content: "You can call us directly at +91 96321 81444 to schedule your visit.",
        },
        {
          id: "q3",
          title: "What are the clinic timings?",
          content: "Please contact us for the latest operational hours and availability.",
        },
      ]}
      sideTitle="Commonly Asked Questions"
      faqsAnimation="blur-reveal"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactText
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      text="Visit us at Metro Poly Clinic for your health needs. Reach out at +91 96321 81444."
      buttons={[
        {
          text: "Call Now",
          href: "tel:+919632181444",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBase
      columns={[
        {
          title: "Clinic",
          items: [
            {
              label: "About Us",
              href: "#about",
            },
            {
              label: "Services",
              href: "#services",
            },
          ],
        },
        {
          title: "Support",
          items: [
            {
              label: "Contact",
              href: "#contact",
            },
            {
              label: "Appointments",
              href: "#contact",
            },
          ],
        },
      ]}
      logoText="Metro Poly Clinic"
      copyrightText="© 2025 Metro Poly Clinic. All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
