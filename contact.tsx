import { Mail, Linkedin, Github, Phone, MapPin, Download } from "lucide-react"

export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-card">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-4xl font-bold mb-12 text-foreground text-center">Get In Touch</h2>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div>
            <h3 className="text-xl font-semibold text-foreground mb-4">Contact Information</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-foreground/70">
                <Mail size={20} className="text-primary" />
                <a href="mailto:244amitbharti@gmail.com" className="hover:text-primary transition">
                  244amitbharti@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-3 text-foreground/70">
                <Phone size={20} className="text-primary" />
                <a href="tel:+917488902665" className="hover:text-primary transition">
                  (+91) 7488902665
                </a>
              </div>
              <div className="flex items-center gap-3 text-foreground/70">
                <MapPin size={20} className="text-primary" />
                <span>Bhilai, Chhattisgarh, India</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-foreground mb-4">Connect With Me</h3>
            <div className="space-y-3">
              <a
                href="https://amit74.blob.core.windows.net/downloads/Amit_Bharti_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-foreground/70 hover:text-primary transition font-semibold"
              >
                <Download size={20} />
                Download Resume
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-foreground/70 hover:text-primary transition"
              >
                <Linkedin size={20} />
                LinkedIn
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-foreground/70 hover:text-primary transition"
              >
                <Github size={20} />
                GitHub
              </a>
            </div>
          </div>
        </div>

        <div className="bg-background rounded-lg p-8 text-center">
          <p className="text-foreground/70 mb-6">
            I'm always interested in hearing about new projects and opportunities. Whether you have a question or just
            want to say hi, feel free to reach out!
          </p>
          <a
            href="mailto:244amitbharti@gmail.com"
            className="inline-block bg-primary text-primary-foreground px-8 py-3 rounded-lg font-semibold hover:bg-primary/90 transition"
          >
            Send Me an Email
          </a>
        </div>
      </div>
    </section>
  )
}
