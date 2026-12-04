import { useForm, ValidationError } from "@formspree/react";
import { Mail, Phone, MapPin, Send } from "lucide-react";

export default function ContactSection({ socialLinks }) {
  const [state, handleSubmit] = useForm("mjkaaayv");

  if (state.succeeded) {
    return <div className="text-center text-green-400 py-20">Thanks for joining!</div>;
  }

  return (
    <section id="contact" className="px-4 sm:px-6 lg:px-8 py-20 sm:py-24 md:py-28">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Get In <span className="bg-gradient-to-r from-green-400 to-green-500 text-transparent bg-clip-text">Touch</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-green-400 to-green-500 mx-auto rounded-full mb-4"></div>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Have a project in mind? Let's work together to create something amazing!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 sm:p-8">
            <h3 className="text-2xl font-semibold text-white mb-6">Send Message</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-gray-300 mb-2 text-sm font-medium">Your Name</label>
                <input id="name" type="text" name="name" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-green-400 transition-colors" placeholder="Type your name" />
                <ValidationError prefix="Name" field="name" errors={state.errors} />
              </div>
              <div>
                <label htmlFor="email" className="block text-gray-300 mb-2 text-sm font-medium">Email Address</label>
                <input type="email" id="email" name="email" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-green-400 transition-colors" placeholder="@example.com" />
                <ValidationError prefix="Email" field="email" errors={state.errors} />
              </div>
              <div>
                <label htmlFor="subject" className="block text-gray-300 mb-2 text-sm font-medium">Subject</label>
                <input id="subject" name="subject" type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-green-400 transition-colors" placeholder="Project Discussion" />
                <ValidationError prefix="Subject" field="subject" errors={state.errors} />
              </div>
              <div>
                <label htmlFor="message" className="block text-gray-300 mb-2 text-sm font-medium">Message</label>
                <textarea id="message" name="message" rows={5} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-green-400 transition-colors resize-none" placeholder="Tell me about your project..." />
                <ValidationError prefix="Message" field="message" errors={state.errors} />
              </div>
              <button type="submit" disabled={state.submitting} className="w-full bg-gradient-to-r from-green-600 to-green-500 hover:from-green-700 hover:to-green-600 text-white px-8 py-4 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all duration-300 shadow-lg shadow-green-500/40 hover:shadow-xl hover:shadow-green-500/60 hover:scale-105">
                Send Message <Send className="w-5 h-5" />
              </button>
            </form>
          </div>

          <div className="space-y-6">
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 sm:p-8 hover:bg-white/10 transition-all duration-300">
              <h3 className="text-2xl font-semibold text-white mb-6">Contact Information</h3>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-green-500/20 p-3 rounded-xl"><Mail className="w-6 h-6 text-green-400" /></div>
                  <div>
                    <h4 className="text-white font-medium mb-1">Email</h4>
                    <p className="text-gray-400">fajarsetiapambudi@gmail.com</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-green-500/20 p-3 rounded-xl"><Phone className="w-6 h-6 text-green-400" /></div>
                  <div>
                    <h4 className="text-white font-medium mb-1">Phone</h4>
                    <p className="text-gray-400">+62883595329 (WA)</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-green-500/20 p-3 rounded-xl"><MapPin className="w-6 h-6 text-green-400" /></div>
                  <div>
                    <h4 className="text-white font-medium mb-1">Location</h4>
                    <p className="text-gray-400">Indonesia</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 sm:p-8 hover:bg-white/10 transition-all duration-300">
              <h3 className="text-xl font-semibold text-white mb-4">Follow Me</h3>
              <div className="grid grid-cols-2 gap-3">
                {socialLinks.map((social, index) => (
                  <a key={index} href={social.href} aria-label={social.label} target={social.label === "Email" ? "_self" : "_blank"} className={`flex items-center gap-2 bg-white/5 p-3 rounded-xl transition-all duration-300 group`}>
                    <social.icon className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
                    <span className="text-sm text-gray-400 group-hover:text-white transition-colors">{social.label}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}