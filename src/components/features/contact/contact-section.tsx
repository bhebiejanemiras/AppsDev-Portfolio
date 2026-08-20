import { useRef } from "react";
import emailjs from "@emailjs/browser";
import { Section } from "@/components/common/section";
import { Button } from "@/components/ui/button";
import facebookIcon from "@/assets/facebook.png";
import instagramIcon from "@/assets/instagram.png";

export function ContactSection() {
  const form = useRef<HTMLFormElement>(null);

  const sendEmail = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!form.current) {
      return;
    }

    try {
      const response = await emailjs.sendForm(
        "service_w5o8e4p",
        "template_x5hlo3c",
        form.current,
        {
          publicKey: "ruhcnv2SeB6jXPneJ",
        }
      );

      console.log("SUCCESS!", response.status, response.text);
      alert("Message sent successfully!");

      form.current.reset();
    } catch (error) {
      console.error("EmailJS Error:", error);
      alert("Message failed to send. Please try again.");
    }
  };

  return (
    <Section className="bg-[#FDF4F4] min-h-[calc(100vh-4rem)] py-16 md:py-20">
      <div className="max-w-2xl mx-auto">

        {/* Section Heading */}
        <div className="text-center mb-10">
          <p className="text-sm font-medium tracking-[0.3em] text-[#7F1416]">
            CONTACT
          </p>

          <h1 className="mt-3 text-4xl md:text-5xl font-serif font-bold text-black">
            Let's Connect
          </h1>

          <p className="mt-4 text-gray-600">
            Have a question, idea, or project in mind? Feel free to reach out.
          </p>
        </div>

        {/* Contact Form */}
        <form
          ref={form}
          onSubmit={sendEmail}
          className="space-y-5"
        >

          {/* Full Name */}
          <div>
            <label
              htmlFor="name"
              className="block text-sm font-medium text-black mb-2"
            >
              Full Name
            </label>

            <input
              id="name"
              name="name"
              type="text"
              placeholder="Enter your full name"
              required
              className="w-full rounded-lg border border-[#E8BFC2] bg-white px-4 py-3 text-sm outline-none focus:border-[#7F1416] focus:ring-1 focus:ring-[#7F1416]"
            />
          </div>

          {/* Email */}
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-black mb-2"
            >
              Email
            </label>

            <input
              id="email"
              name="email"
              type="email"
              placeholder="Enter your email"
              required
              className="w-full rounded-lg border border-[#E8BFC2] bg-white px-4 py-3 text-sm outline-none focus:border-[#7F1416] focus:ring-1 focus:ring-[#7F1416]"
            />
          </div>

          {/* Message */}
          <div>
            <label
              htmlFor="message"
              className="block text-sm font-medium text-black mb-2"
            >
              Message
            </label>

            <textarea
              id="message"
              name="message"
              rows={6}
              placeholder="Write your message..."
              required
              className="w-full resize-none rounded-lg border border-[#E8BFC2] bg-white px-4 py-3 text-sm outline-none focus:border-[#7F1416] focus:ring-1 focus:ring-[#7F1416]"
            />
          </div>

          {/* Submit Button */}
          <div className="flex justify-center pt-2">
            <Button
              type="submit"
              className="bg-[#7F1416] hover:bg-[#5C0D0F] px-8"
            >
              Send Message
            </Button>
          </div>
        </form>

        {/* Divider */}
        <div className="flex items-center justify-center gap-4 mt-8">
          <div className="w-12 h-px bg-[#7F1416]" />

          <span className="text-sm font-medium text-[#7F1416]">
            or
          </span>

          <div className="w-12 h-px bg-[#7F1416]" />
        </div>

        {/* Social Links */}
        <div className="flex justify-center gap-5 mt-5">

          {/* Facebook */}
          <a
            href="https://www.facebook.com/patootieeey/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
          >
            <img
              src={facebookIcon}
              alt="Facebook"
              className="w-10 h-10 object-contain hover:scale-110 transition-transform"
            />
          </a>

          {/* Instagram */}
          <a
            href="https://www.instagram.com/lovelots.bjin/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
          >
            <img
              src={instagramIcon}
              alt="Instagram"
              className="w-10 h-10 object-contain hover:scale-110 transition-transform"
            />
          </a>

        </div>

      </div>
    </Section>
  );
}