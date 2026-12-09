import React from 'react';
import { motion } from 'framer-motion';
import { maharaniiConfig } from '../data/config';
import { Compass, Sparkles, Heart } from 'lucide-react';

export const JourneyTimeline = () => {
  return (
    <section className="py-20 px-4 max-w-5xl mx-auto">
      <div className="text-center mb-16 space-y-3">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-400/30 text-sm font-semibold">
          <Compass className="w-4 h-4 text-purple-400" />
          <span>Our Journey & Future Timeline 🌎</span>
        </div>
        <h2 className="text-3xl md:text-5xl font-extrabold font-outfit text-white glow-text-pink">
          Milestones Of Us 💕
        </h2>
      </div>

      <div className="relative border-l-2 border-pink-400/40 ml-4 md:ml-32 space-y-12 pl-6 md:pl-10">
        {maharaniiConfig.timeline.map((step, idx) => (
          <motion.div
            key={step.id}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="relative group"
          >
            {/* Timeline Dot */}
            <div className="absolute -left-[31px] md:-left-[47px] top-1.5 w-10 h-10 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 border-2 border-white flex items-center justify-center text-lg shadow-lg group-hover:scale-125 transition-transform">
              {step.icon}
            </div>

            {/* Timeline Content Glass Card */}
            <div className="glass-card p-6 rounded-2xl border border-pink-400/30 group-hover:border-pink-400/70 transition-all group-hover:shadow-[0_0_25px_rgba(255,77,141,0.25)]">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-2xl font-bold font-cursive text-pink-300">
                  {step.title}
                </h3>
                <span className="text-xs px-3 py-1 rounded-full bg-pink-500/20 text-pink-200 border border-pink-400/20 font-semibold">
                  Step {step.id}
                </span>
              </div>
              <p className="text-purple-100/90 font-outfit text-base md:text-lg">
                {step.desc}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
