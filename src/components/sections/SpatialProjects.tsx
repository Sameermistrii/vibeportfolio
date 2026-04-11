import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { projects } from '../../data/projects';

export default function SpatialProjects() {
  return (
    <section id="projects" className="relative py-32 px-6 lg:pl-32 overflow-x-hidden">
      {/* 3D Perspective Grid Background */}
      <div className="perspective-grid-bg pointer-events-none opacity-40" />
      
      {/* CRT Overlay */}
      <div className="fixed inset-0 pointer-events-none z-[100] opacity-[0.03] overflow-hidden crt-overlay" />

      <div className="max-w-7xl mx-auto relative z-10 min-w-0">
        {/* Section Header */}
        <div className="mb-20 relative min-w-0">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 mb-4"
          >
            <div className="w-2 h-2 bg-[#00fbfb] shadow-[0_0_8px_#00fbfb]" />
            <span className="text-[#00fbfb] text-[10px] font-mono tracking-[0.4em] uppercase">
              System_Active // Intelligence_Feed
            </span>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="w-full max-w-full font-display font-black text-white uppercase tracking-tighter mb-6 glitch-text-effect text-[clamp(1.75rem,6.5vw+0.35rem,3.35rem)] sm:text-5xl md:text-6xl lg:text-7xl leading-[0.95] break-words [overflow-wrap:anywhere]"
            data-text="SPATIAL_PROJECTS"
          >
            SPATIAL_PROJECTS
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-[#b9cac9] max-w-2xl font-sans text-lg leading-relaxed font-light"
          >
            Authorized access only. Displaying encrypted project dossier. 
            Neural link synchronized. Spatial rendering of active development protocols completed.
          </motion.p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50, rotateX: 10 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ 
                duration: 0.8, 
                delay: index * 0.1,
                ease: [0.16, 1, 0.3, 1]
              }}
              className={`group relative flex flex-col glass rounded-none border-[#00fbfb]/10 hover:border-[#00fbfb]/40 transition-all duration-500 transform-gpu ${
                index % 2 === 1 ? 'md:translate-y-16' : ''
              }`}
            >
              {/* Image Container */}
              <div className="relative h-72 overflow-hidden bg-black/40">
                <div className="neural-scan-line" />
                
                <motion.img 
                  src={project.image} 
                  alt={project.title}
                  whileHover={{ scale: 1.05 }}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 opacity-40 group-hover:opacity-80"
                  referrerPolicy="no-referrer"
                />
                
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
                
                {/* Project ID Tag */}
                <div className="absolute top-6 left-6 bg-[#00fbfb] text-black px-3 py-1 text-[9px] font-mono font-bold tracking-[0.2em] uppercase">
                  [PROJ_0{project.id}]
                </div>
              </div>

              {/* Content Container */}
              <div className="p-10 flex-grow flex flex-col justify-between bg-black/20 backdrop-blur-md">
                <div>
                  <a 
                    href={project.url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="cursor-target block group/title"
                  >
                    <motion.h3 
                      whileHover={{ x: 5 }}
                      className="text-3xl font-display font-bold text-white mb-4 tracking-tight group-hover/title:text-[#00fbfb] transition-colors"
                    >
                      {project.title}
                    </motion.h3>
                  </a>
                  
                  <div className="flex flex-wrap gap-3 mb-8">
                    {project.tags.map(tag => (
                      <span key={tag} className="text-[9px] border border-[#00fbfb]/20 text-[#00fbfb]/60 px-3 py-1 uppercase tracking-widest font-mono group-hover:border-[#00fbfb]/40 group-hover:text-[#00fbfb] transition-colors">
                        {tag.replace(' ', '_')}
                      </span>
                    ))}
                  </div>
                </div>

                <motion.a 
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ x: 10 }}
                  className="cursor-target w-fit flex items-center gap-3 text-[#00fbfb] font-mono font-bold uppercase text-[10px] tracking-[0.3em] transition-all group/btn"
                >
                  <span>EXPLORE_FILES</span>
                  <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </motion.a>
              </div>

              {/* Decorative Corner */}
              <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-[#00fbfb]/0 group-hover:border-[#00fbfb]/40 transition-all duration-500" />
            </motion.div>
          ))}
        </div>

        {/* System Metadata Footer */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-40 pt-12 border-t border-[#00fbfb]/10 grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {[
            { label: 'Transmission', value: 'STABLE_LINK_94%' },
            { label: 'Coordinates', value: '37.7749° N, 122.4194° W' },
            { label: 'Uptime', value: '124:59:02:11' },
            { label: 'Encryption', value: 'AES-256-QUANTUM' }
          ].map((item) => (
            <div key={item.label}>
              <p className="text-[9px] text-[#93d2d1]/50 uppercase tracking-[0.3em] mb-2 font-mono">{item.label}</p>
              <p className="text-[11px] font-mono text-[#00fbfb] tracking-widest">{item.value}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
