import { Button } from "@/components/ui/button";
import { ArrowRight, Heart, Users, Shield, Lightbulb, ChevronLeft } from "lucide-react";
import { Link } from "wouter";
import { motion } from "framer-motion";

export default function ExperienceRed() {
  return (
    <div className="min-h-screen bg-[#1a0505] text-red-50 font-sans selection:bg-red-500/30">
      
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 px-6 py-4 flex justify-between items-center backdrop-blur-sm border-b border-red-900/30">
        <Link href="/">
          <a className="flex items-center text-red-400 hover:text-red-200 transition-colors">
            <ChevronLeft className="w-5 h-5 mr-1" /> Return to Orbit
          </a>
        </Link>
        <div className="text-xl font-bold tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-orange-300">
          argusCX / HUMANITY
        </div>
        <Link href="/contact">
          <Button variant="outline" className="border-red-500/50 text-red-300 hover:bg-red-900/50 hover:text-red-100">
            Connect with an Expert
          </Button>
        </Link>
      </nav>

      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[url('/images/bg-red.png')] bg-cover bg-center opacity-20"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a0505]/90 via-[#1a0505]/60 to-[#1a0505]"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl ml-auto text-right"
          >
            <div className="flex items-center justify-end space-x-2 text-orange-400 mb-6 tracking-widest uppercase text-sm font-sans">
              <span className="w-1.5 h-1.5 bg-orange-400 rounded-full animate-pulse"></span>
              <span>Human Connection: Active</span>
              <Heart className="w-4 h-4 fill-current" />
            </div>
            
            <h1 className="text-6xl md:text-8xl font-heading font-black mb-8 leading-none">
              <span className="text-transparent bg-clip-text bg-gradient-to-l from-red-500 via-orange-400 to-white">AMPLIFIED</span><br />
              <span className="text-white drop-shadow-[0_0_30px_rgba(249,115,22,0.5)]">HUMAN</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-red-200/80 max-w-2xl ml-auto border-r-2 border-orange-500/50 pr-6 py-2">
              argusCX Neural architecture handles the data; amplified humans provide the nuance, blending AI speed with radical empathy and strategic judgement.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Grid */}
      <section className="py-20 border-y border-red-900/30 bg-red-950/10 backdrop-blur-sm">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
            {[
              { label: "Expert Oversight", value: "100%", icon: Shield, desc: "Human review on critical tasks" },
              { label: "Client Satisfaction", value: "4.9/5", icon: Users, desc: "Verified client ratings" },
              { label: "Creative Solutions", value: "Infinite", icon: Lightbulb, desc: "Thinking outside the algorithm" },
            ].map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="p-8 border border-red-500/20 bg-red-900/5 hover:bg-red-900/20 transition-colors group rounded-2xl"
              >
                <stat.icon className="w-10 h-10 text-orange-400 mb-6 group-hover:text-red-400 transition-colors mx-auto md:mx-0" />
                <h3 className="text-5xl font-sans font-bold text-white mb-2">{stat.value}</h3>
                <p className="text-orange-300 font-bold mb-1">{stat.label}</p>
                <p className="text-red-400/60 text-sm">{stat.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Feature Deep Dive */}
      <section className="py-24 relative">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-16 items-center">
             {/* Visual */}
             <div className="order-2 md:order-1 relative">
                <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-red-600 rounded-full blur-[100px] opacity-20"></div>
                <div className="relative bg-[#2a0a0a] border border-red-500/30 p-8 rounded-2xl shadow-2xl">
                   <div className="flex items-start gap-4 mb-6">
                      <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center text-orange-700 font-bold text-lg">JS</div>
                      <div className="bg-red-900/30 p-4 rounded-r-xl rounded-bl-xl text-red-100 text-sm">
                        <p className="mb-2">I noticed the AI flagged this email as routine, but given the client's tone, I think we should handle this personally. They seem anxious about the deadline.</p>
                        <p className="text-red-400 text-xs">Human Expert • Just now</p>
                      </div>
                   </div>
                   <div className="flex items-start gap-4 justify-end">
                      <div className="bg-orange-500/20 p-4 rounded-l-xl rounded-br-xl text-orange-100 text-sm text-right">
                        <p className="mb-2">Agreed. Good catch. Let's schedule a quick call to reassure them instead of just emailing.</p>
                        <p className="text-orange-400 text-xs">You • Just now</p>
                      </div>
                   </div>
                </div>
             </div>

            <div className="order-1 md:order-2 text-right">
              <h2 className="text-4xl font-heading font-bold text-white mb-6">The Human Element</h2>
              <div className="space-y-6">
                <div className="flex gap-4 flex-row-reverse">
                  <div className="w-10 h-10 bg-red-500/10 border border-red-500/30 flex items-center justify-center shrink-0 rounded-full">
                    <span className="text-orange-400 font-bold text-sm">01</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-orange-100 mb-1">Strategic Context</h3>
                    <p className="text-red-200/60 text-sm">Human experts interpret the "why" to align actions with outcomes, transforming live intelligence into purposeful strategy that powers growth and brand loyalty.</p>
                  </div>
                </div>

                <div className="flex gap-4 flex-row-reverse">
                  <div className="w-10 h-10 bg-red-500/10 border border-red-500/30 flex items-center justify-center shrink-0 rounded-full">
                    <span className="text-orange-400 font-bold text-sm">02</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-orange-100 mb-1">Applied Wisdom</h3>
                    <p className="text-red-200/60 text-sm">Thought leaders armed with real time intelligence, navigating high complexity tasks with nuanced judgement and oversight.</p>
                  </div>
                </div>

                <div className="flex gap-4 flex-row-reverse">
                  <div className="w-10 h-10 bg-red-500/10 border border-red-500/30 flex items-center justify-center shrink-0 rounded-full">
                    <span className="text-orange-400 font-bold text-sm">03</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-orange-100 mb-1">Informed Intuition</h3>
                    <p className="text-red-200/60 text-sm">Seasoned human expertise augmented by real time data, empowering high stakes decision with radical empathy.</p>
                  </div>
                </div>

                <div className="flex gap-4 flex-row-reverse">
                  <div className="w-10 h-10 bg-red-500/10 border border-red-500/30 flex items-center justify-center shrink-0 rounded-full">
                    <span className="text-orange-400 font-bold text-sm">04</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-orange-100 mb-1">Behavioral Mentorship</h3>
                    <p className="text-red-200/60 text-sm">Empathetic coaching that transforms automated insight into behavioral mastery.</p>
                  </div>
                </div>

                <div className="flex gap-4 flex-row-reverse">
                  <div className="w-10 h-10 bg-red-500/10 border border-red-500/30 flex items-center justify-center shrink-0 rounded-full">
                    <span className="text-orange-400 font-bold text-sm">05</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-orange-100 mb-1">Operational Fluidity</h3>
                    <p className="text-red-200/60 text-sm">The human agility to pivot in real time, translating predictive data into seamless execution that maintains service excellence through every surge.</p>
                  </div>
                </div>

                <div className="flex gap-4 flex-row-reverse">
                  <div className="w-10 h-10 bg-red-500/10 border border-red-500/30 flex items-center justify-center shrink-0 rounded-full">
                    <span className="text-orange-400 font-bold text-sm">06</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-orange-100 mb-1">Adaptive Expertise</h3>
                    <p className="text-red-200/60 text-sm">The human ability to synthesize micro learnings and apply to new unpredictable scenario ensuring agility in ever evolving landscape.</p>
                  </div>
                </div>
              </div>
              <div className="mt-8 flex justify-end">
                 <Link href="/services">
                  <Button className="bg-orange-600 hover:bg-orange-500 text-white font-bold px-8 py-6 rounded-full shadow-[0_0_20px_rgba(234,88,12,0.3)] hover:shadow-[0_0_30px_rgba(234,88,12,0.5)] transition-all">
                    MEET YOUR TEAM <Heart className="ml-2 w-5 h-5" />
                  </Button>
                 </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}