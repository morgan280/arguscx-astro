import { Button } from "@/components/ui/button";
import { ArrowRight, Zap, Cpu, Network, Database, ChevronLeft } from "lucide-react";
import { Link } from "wouter";
import { motion } from "framer-motion";

export default function ExperienceBlue() {
  return (
    <div className="min-h-screen bg-black text-blue-50 font-sans selection:bg-blue-500/30">
      
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 px-6 py-4 flex justify-between items-center backdrop-blur-sm border-b border-blue-900/30">
        <Link href="/">
          <a className="flex items-center text-blue-400 hover:text-blue-200 transition-colors">
            <ChevronLeft className="w-5 h-5 mr-1" /> Return to Orbit
          </a>
        </Link>
        <div className="text-xl font-bold tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
          WKM / AUTOMATION
        </div>
        <Link href="/contact">
          <Button variant="outline" className="border-blue-500/50 text-blue-300 hover:bg-blue-900/50 hover:text-blue-100">
            Initialize System
          </Button>
        </Link>
      </nav>

      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[url('/images/bg-blue.png')] bg-cover bg-center opacity-20"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/50 to-black"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl"
          >
            <div className="flex items-center space-x-2 text-cyan-400 mb-6 tracking-widest uppercase text-sm font-mono">
              <Cpu className="w-4 h-4" />
              <span>System Status: Online</span>
              <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-pulse"></span>
            </div>
            
            <h1 className="text-6xl md:text-8xl font-heading font-black mb-8 leading-none">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-cyan-400 to-white">INTELLIGENT</span><br />
              <span className="text-white drop-shadow-[0_0_30px_rgba(6,182,212,0.5)]">EFFICIENCY</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-blue-200/80 max-w-2xl border-l-2 border-cyan-500/50 pl-6 py-2">
              Powered by WKM’s Neural architecture , we deliver zero latency processing and infinite scalability. Our Machine layer never sleeps, so your business never stops
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Grid */}
      <section className="py-20 border-y border-blue-900/30 bg-blue-950/10 backdrop-blur-sm">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { label: "Processing Speed", value: "0.02s", icon: Zap, desc: "Latency per interaction" },
              { label: "Uptime Guarantee", value: "99.99%", icon: Network, desc: "Global redundancy" },
              { label: "Data Points", value: "4M+", icon: Database, desc: "Processed daily" },
            ].map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="p-8 border border-blue-500/20 bg-blue-900/5 hover:bg-blue-900/20 transition-colors group"
              >
                <stat.icon className="w-10 h-10 text-cyan-400 mb-6 group-hover:drop-shadow-[0_0_10px_rgba(34,211,238,0.8)] transition-all" />
                <h3 className="text-5xl font-mono font-bold text-white mb-2">{stat.value}</h3>
                <p className="text-cyan-300 font-bold mb-1">{stat.label}</p>
                <p className="text-blue-400/60 text-sm font-mono">{stat.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Feature Deep Dive */}
      <section className="py-24 relative">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-heading font-bold text-white mb-6">The Algorithmic Advantage</h2>
              <div className="space-y-8">
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-blue-500/10 border border-blue-500/30 flex items-center justify-center shrink-0">
                    <span className="text-cyan-400 font-mono">01</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-cyan-100 mb-2">Predictive Modeling</h3>
                    <p className="text-blue-200/60">Our agents don't just react; they anticipate. Calendar conflicts are resolved before they happen.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-blue-500/10 border border-blue-500/30 flex items-center justify-center shrink-0">
                    <span className="text-cyan-400 font-mono">02</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-cyan-100 mb-2">Recursive Learning</h3>
                    <p className="text-blue-200/60">Every interaction refines the model. Your virtual workforce gets smarter with every keystroke.</p>
                  </div>
                </div>
              </div>
              <div className="mt-10">
                 <Link href="/services">
                  <Button className="bg-cyan-500 hover:bg-cyan-400 text-black font-bold px-8 py-6 rounded-none border-b-4 border-cyan-700 hover:border-cyan-600 active:border-0 active:translate-y-1 transition-all">
                    DEPLOY AUTOMATION <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                 </Link>
              </div>
            </div>
            
            {/* Visual Representation of "Code" or "Data" */}
            <div className="bg-black border border-blue-500/30 p-6 font-mono text-sm text-blue-400 shadow-[0_0_50px_rgba(6,182,212,0.1)] relative overflow-hidden group">
               <div className="absolute inset-0 bg-blue-500/5 animate-pulse"></div>
               <div className="relative z-10 space-y-2 opacity-80">
                 <p><span className="text-purple-400">const</span> <span className="text-yellow-300">initProtocol</span> = <span className="text-cyan-300">async</span> () ={">"} {"{"}</p>
                 <p className="pl-4"><span className="text-purple-400">await</span> <span className="text-blue-300">neuralNet</span>.<span className="text-yellow-300">connect</span>();</p>
                 <p className="pl-4"><span className="text-gray-500">// Optimizing workflow parameters...</span></p>
                 <p className="pl-4"><span className="text-purple-400">return</span> <span className="text-green-400">Efficiency.MAX</span>;</p>
                 <p>{"}"}</p>
                 <br/>
                 <p>{">"} System optimized.</p>
                 <p>{">"} Latency reduced by 94%.</p>
                 <p className="animate-pulse">{">"} Awaiting command_</p>
               </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}