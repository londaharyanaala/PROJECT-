import { ContactForm } from "@/components/contact-form";

export default function ContactSection() {
  return (
    <section id="contact" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tighter">
              Get in Touch
            </h2>
            <p className="text-lg text-muted-foreground">
              Have questions or suggestions? We'd love to hear from you.
              Fill out the form and our team will get back to you shortly.
            </p>
          </div>
          <div className="w-full">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
