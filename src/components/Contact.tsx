// src/sections/Contact.tsx
import { SectionTitle } from "../components/SectionTitle";
import { motion } from "framer-motion";
// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { Mail, Linkedin, Github, Phone } from "lucide-react";

export function Contact() {
  const contacts = [
    {
      name: "Email",
      icon: <Mail className="w-6 h-6" />,
      link: "mailto:jaddaouiayoub02@gmail.com",
      color: "#EAB676",
    },
    {
      name: "LinkedIn",
      icon: <Linkedin className="w-6 h-6" />,
      link: "https://www.linkedin.com/in/ayoub-jaddaoui-392514250",
      color: "#0A66C2",
    },
    // {
    //   name: "GitHub",
    //   icon: <Github className="w-6 h-6" />,
    //   link: "https://github.com/ayoub-jaddaoui",
    //   color: "#333333",
    // },
    {
      name: "Téléphone",
      icon: <Phone className="w-6 h-6" />,
      link: "tel:+212700547163",
      color: "#E3B23C",
    },
    {
      name: "WhatsApp",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 32 32"
          fill="currentColor"
          className="w-6 h-6 text-[#25D366]"
        >
          <path d="M16.03 2.003c-7.732 0-14 6.268-14 14 0 2.47.646 4.893 1.878 7.027L2 30l7.189-1.865A13.94 13.94 0 0 0 16.03 30c7.732 0 14-6.268 14-14s-6.268-13.997-14-13.997zm0 25.583c-2.207 0-4.372-.58-6.273-1.676l-.449-.263-4.263 1.106 1.14-4.157-.291-.43A11.91 11.91 0 0 1 4.12 16.03c0-6.578 5.349-11.93 11.93-11.93 6.578 0 11.93 5.352 11.93 11.93s-5.352 11.93-11.93 11.93zm6.614-8.96c-.359-.18-2.131-1.05-2.463-1.17-.332-.12-.574-.18-.816.18-.24.359-.936 1.17-1.146 1.41-.211.24-.42.27-.779.09-.359-.18-1.517-.56-2.89-1.78-1.067-.95-1.787-2.12-1.997-2.48-.21-.36-.023-.555.158-.734.162-.162.359-.42.539-.63.18-.21.24-.36.359-.6.12-.24.06-.45-.03-.63-.09-.18-.816-1.962-1.116-2.688-.294-.706-.594-.609-.816-.62-.21-.01-.45-.01-.689-.01-.24 0-.63.09-.96.45s-1.26 1.23-1.26 3c0 1.77 1.29 3.48 1.47 3.72.18.24 2.538 3.87 6.156 5.42.86.37 1.53.59 2.05.75.86.27 1.64.23 2.26.14.69-.1 2.13-.87 2.43-1.71.3-.84.3-1.56.21-1.71-.09-.15-.33-.24-.689-.42z" />
        </svg>
      ),
      link: "https://wa.me/212700547163",
      color: "#25D366",
    },
  ];

  return (
    <section id="contact" className="py-16">
      <SectionTitle>Contact</SectionTitle>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex flex-col items-center justify-center gap-8  rounded-2xl py-10 px-6 border border-[#EAB676]/20 dark:border-[#E3B23C]/30 shadow-sm"
      >
        <p className="text-center  max-w-xl leading-relaxed">
          Vous pouvez me contacter directement via mes réseaux ou par email.  
          Je suis toujours ouvert aux opportunités, collaborations et échanges autour du développement web, du data et de l’innovation.
        </p>

        {/* Icônes */}
        <div className="flex flex-wrap justify-center gap-6 mt-4">
          {contacts.map((c) => (
            <motion.a
              key={c.name}
              href={c.link}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.15 }}
              whileTap={{ scale: 0.95 }}
              className="flex flex-col items-center text-center group"
            >
              <div
                className="w-14 h-14 flex items-center justify-center rounded-full shadow-md transition-all duration-300"
                style={{
                  background: `linear-gradient(135deg, ${c.color}55, ${c.color}99)`,
                }}
              >
                <div className=" group-hover:scale-110 transition-transform duration-300">
                  {c.icon}
                </div>
              </div>
              <span className="text-sm font-medium mt-2 ">
                {c.name}
              </span>
            </motion.a>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
