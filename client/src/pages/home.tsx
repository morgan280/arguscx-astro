import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, Zap, Clock, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "wouter";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden bg-background">
        <div className="absolute inset-0 z-0 opacity-10 pointer-events-none">
           <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary rounded-full blur-[128px]" />
           <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-secondary rounded-full blur-[128px]" />
        </div>

        <div className="container relative z-10 mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-8"
            >
              <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium border border-primary/20">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
                <span>The Future of Work is Hybrid</span>
              </div>
              
              <h1 className="text-5xl md:text-6xl font-heading font-bold tracking-tight text-foreground leading-[1.1]">
                Your Team Just <br/>
                <span className="text-gradient">Got Smarter</span> <br/>
                (And You’re Still in Control)
              </h1>
              
              <p className="text-xl text-muted-foreground max-w-lg leading-relaxed">
                The first virtual assistant service where AI and humans work together—so you get the speed of automation with the judgment of real people.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="rounded-full text-lg h-14 px-8 bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20">
                  Get Started Free <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
                <Link href="/services">
                  <Button variant="outline" size="lg" className="rounded-full text-lg h-14 px-8 border-2">
                    See How It Works
                  </Button>
                </Link>
              </div>

              <div className="flex items-center space-x-4 pt-4 text-sm text-muted-foreground">
                <div className="flex items-center">
                  <CheckCircle2 className="w-4 h-4 text-primary mr-1" /> No Contract
                </div>
                <div className="flex items-center">
                  <CheckCircle2 className="w-4 h-4 text-primary mr-1" /> 14-Day Free Trial
                </div>
                <div className="flex items-center">
                  <CheckCircle2 className="w-4 h-4 text-primary mr-1" /> Cancel Anytime
                </div>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/10 ring-1 ring-black/5 aspect-video group">
                 <img 
                   src="/images/hero-collaboration.png" 
                   alt="AI Dashboard and Human Collaboration" 
                   className="object-cover w-full h-full transform transition-transform duration-700 group-hover:scale-105"
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8">
                   <div className="text-white space-y-1">
                     <p className="text-sm font-medium opacity-80 uppercase tracking-widest">Active Session</p>
                     <p className="text-lg font-semibold">Agent AI-04 processing data • Human Review pending</p>
                   </div>
                 </div>
              </div>
              
              {/* Floating Cards */}
              <div className="absolute -bottom-6 -left-6 bg-card p-4 rounded-xl shadow-xl border border-border/50 max-w-[200px] animate-bounce-slow hidden md:block">
                <div className="flex items-center space-x-3 mb-2">
                  <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                    <Zap className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Productivity</p>
                    <p className="font-bold text-foreground">+73% Increase</p>
                  </div>
                </div>
              </div>

              <div className="absolute -top-6 -right-6 bg-card p-4 rounded-xl shadow-xl border border-border/50 max-w-[200px] animate-bounce-slow delay-1000 hidden md:block">
                <div className="flex items-center space-x-3 mb-2">
                  <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Response Time</p>
                    <p className="font-bold text-foreground">&lt; 5 Minutes</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Comparison Section */}
      <section className="py-24 bg-muted/30" id="how-it-works">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">Why WNC/AI Beats Traditional VAs</h2>
            <p className="text-lg text-muted-foreground">Stop waiting for humans to do robot work. We combine the best of both worlds.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* The Old Way */}
            <div className="bg-card p-8 rounded-2xl border border-border/60 shadow-sm opacity-80 hover:opacity-100 transition-opacity">
              <h3 className="text-xl font-bold mb-6 flex items-center text-muted-foreground">
                <span className="w-2 h-2 rounded-full bg-gray-400 mr-2"></span>
                Traditional VAs
              </h3>
              <ul className="space-y-6">
                <li className="flex items-start">
                  <Clock className="w-5 h-5 text-red-400 mr-3 mt-1" />
                  <div>
                    <strong className="block text-foreground">Slow Responses</strong>
                    <span className="text-sm text-muted-foreground">Wait hours for email replies or scheduling confirmations.</span>
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="text-xl mr-3">😴</span>
                  <div>
                    <strong className="block text-foreground">Limited Hours</strong>
                    <span className="text-sm text-muted-foreground">Only works 9-5. Urgent tasks wait until morning.</span>
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="text-xl mr-3">📉</span>
                  <div>
                    <strong className="block text-foreground">Human Error</strong>
                    <span className="text-sm text-muted-foreground">Manual data entry leads to typos and mistakes.</span>
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="text-xl mr-3">💰</span>
                  <div>
                    <strong className="block text-foreground">Expensive Scaling</strong>
                    <span className="text-sm text-muted-foreground">Need more work? Hire more people. Linear cost growth.</span>
                  </div>
                </li>
              </ul>
            </div>

            {/* The WNC/AI Way */}
            <div className="bg-white dark:bg-card p-8 rounded-2xl border-2 border-primary/20 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-secondary"></div>
              <h3 className="text-xl font-bold mb-6 flex items-center text-primary">
                <Zap className="w-5 h-5 mr-2 fill-primary" />
                WNC/AI Human-Agent Teams
              </h3>
              <ul className="space-y-6">
                <li className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-green-500 mr-3 mt-1" />
                  <div>
                    <strong className="block text-foreground">Instant Action</strong>
                    <span className="text-sm text-muted-foreground">AI drafts emails & schedules instantly. Humans approve complex tasks.</span>
                  </div>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-green-500 mr-3 mt-1" />
                  <div>
                    <strong className="block text-foreground">24/7 Coverage</strong>
                    <span className="text-sm text-muted-foreground">AI never sleeps. Critical tasks handled anytime.</span>
                  </div>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-green-500 mr-3 mt-1" />
                  <div>
                    <strong className="block text-foreground">Machine Precision</strong>
                    <span className="text-sm text-muted-foreground">99.2% accuracy on data entry and routine processing.</span>
                  </div>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-green-500 mr-3 mt-1" />
                  <div>
                    <strong className="block text-foreground">Effortless Scaling</strong>
                    <span className="text-sm text-muted-foreground">Handle 10x volume without 10x headcount.</span>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof / Metrics */}
      <section className="py-20 bg-background border-y border-border">
        <div className="container mx-auto px-4">
           <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
             {[
               { label: "Productivity Increase", value: "73%", icon: Zap },
               { label: "Response Time", value: "< 5min", icon: Clock },
               { label: "Accuracy Rate", value: "99.2%", icon: ShieldCheck },
               { label: "Client Satisfaction", value: "4.9/5", icon: CheckCircle2 },
             ].map((stat, i) => (
               <div key={i} className="p-4">
                 <div className="mx-auto w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4 text-primary">
                   <stat.icon size={24} />
                 </div>
                 <h4 className="text-4xl font-bold font-heading mb-1">{stat.value}</h4>
                 <p className="text-muted-foreground font-medium">{stat.label}</p>
               </div>
             ))}
           </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/abstract-network.png')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">Ready to upgrade your workflow?</h2>
          <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">Join the future of work. Experience the power of Human-Agent teaming today.</p>
          <Button size="lg" variant="secondary" className="rounded-full h-14 px-10 text-lg shadow-xl hover:scale-105 transition-transform text-foreground">
            Get Started Now
          </Button>
        </div>
      </section>

    </div>
  );
}