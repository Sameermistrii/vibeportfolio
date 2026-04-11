import { motion } from 'motion/react';
import { Mail, Github, Twitter, Linkedin, Send } from 'lucide-react';
import { contactData } from '../../data/contact';

const iconMap = {
  Mail,
  Github,
  Twitter,
  Linkedin
};

export default function Contact() {
  return (
    <section id="contact" className="py-32 px-6 relative">
      <div className="max-w-7xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="text-5xl md:text-8xl lg:text-9xl font-display font-black tracking-tighter mb-8 opacity-10 hover:opacity-100 transition-opacity duration-700 cursor-default select-none uppercase text-white">
            {contactData.title.split(' ').slice(0, 2).join(' ')} <span className="text-[#c1fffe]">{contactData.title.split(' ').slice(2).join(' ')}</span>
          </h2>
          <p className="text-xl text-white/60 max-w-xl mx-auto font-light">
            {contactData.subtitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start text-left">
          <div className="space-y-8">
            <div className="glass p-8 rounded-none border-white/10">
              <h3 className="text-2xl font-display font-bold mb-6 text-white uppercase tracking-tight">Connect_Nodes</h3>
              <div className="grid grid-cols-2 gap-4">
                {contactData.socials.map((social) => {
                  const Icon = iconMap[social.platform as keyof typeof iconMap] || Mail;
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cursor-target flex items-center gap-3 p-4 bg-white/5 hover:bg-[#c1fffe]/10 border border-white/5 hover:border-[#c1fffe]/30 transition-all group"
                    >
                      <Icon className="w-5 h-5 text-white/40 group-hover:text-[#c1fffe] transition-colors" />
                      <span className="text-[10px] font-mono uppercase tracking-widest text-white/60 group-hover:text-white transition-colors">{social.label}</span>
                    </a>
                  );
                })}
              </div>
            </div>

            {/* System Metadata in Contact */}
            <div className="grid grid-cols-2 gap-4">
              {contactData.systemStatus.map((item) => (
                <div key={item.label} className="glass p-4 border-white/5">
                  <p className="text-[8px] text-white/30 uppercase tracking-[0.3em] mb-1 font-mono">{item.label}</p>
                  <p className="text-[10px] font-mono text-[#c1fffe] tracking-widest">{item.value}</p>
                </div>
              ))}
            </div>
          </div>

          <form className="glass p-8 rounded-none border-white/10 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <input 
                type="text" 
                placeholder="NAME" 
                className="cursor-target bg-white/5 border border-white/10 rounded-none px-4 py-4 focus:outline-none focus:border-[#c1fffe]/50 transition-colors font-mono text-[10px] text-white"
              />
              <input 
                type="email" 
                placeholder="EMAIL" 
                className="cursor-target bg-white/5 border border-white/10 rounded-none px-4 py-4 focus:outline-none focus:border-[#c1fffe]/50 transition-colors font-mono text-[10px] text-white"
              />
            </div>
            <textarea 
              placeholder="TRANSMISSION_DATA" 
              rows={4}
              className="cursor-target w-full bg-white/5 border border-white/10 rounded-none px-4 py-4 focus:outline-none focus:border-[#c1fffe]/50 transition-colors resize-none font-mono text-[10px] text-white"
            />
            <button className="cursor-target w-full bg-[#c1fffe] text-[#004343] font-mono font-bold py-5 tracking-[0.2em] uppercase flex items-center justify-center gap-3 hover:bg-[#c1fffe]/80 transition-all group">
              SEND_TRANSMISSION <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
