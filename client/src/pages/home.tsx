import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, Zap, Clock, ShieldCheck, BarChart3, Users, Lock, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "wouter";

export default function Home() {
  const features = [
    {
      icon: <Users className="w-6 h-6 text-primary" />,
      title: "Seamless Integration",
      description: "Our agents plug directly into your existing tools—Slack, Gmail, Asana, and more. No learning curve required."
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-primary" />,
      title: "Enterprise-Grade Security",
      description: "Your data is encrypted at rest and in transit. SOC 2 Type II compliant processes ensure your privacy."
    },
    {
      icon: <BarChart3 className="w-6 h-6 text-primary" />,
      title: "Real-Time Analytics",
      description: "Track task completion, hours saved, and productivity metrics in your personalized dashboard."
    },
    {
      icon: <Lock className="w-6 h-6 text-primary" />,
      title: "Human Oversight",
      description: "Every sensitive action is reviewed by a qualified human expert before it's executed. Zero hallucinations."
    }
  ];

  return (
    <div className="flex flex-col min-h-screen">
      
      {/* Hero Section */}
      <section className="relative pt-24 pb-36 overflow-hidden bg-background">
        <div className="absolute inset-0 z-0 opacity-10 pointer-events-none">
           <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary rounded-full blur-[140px]" />
           <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-secondary rounded-full blur-[140px]" />
        </div>

        <div className="container relative z-10 mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-8"
            >
              <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-1.5 rounded-full text-sm font-medium border border-primary/20 backdrop-blur-sm">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary"></span>
                </span>
                <span>The Future of Work is Hybrid</span>
              </div>
              
              <h1 className="text-6xl md:text-7xl font-heading font-bold tracking-tight text-foreground leading-[1.05]">
                Your Team Just <br/>
                <span className="text-gradient">Got Smarter</span> <br/>
                <span className="text-4xl md:text-5xl font-normal text-muted-foreground block mt-2">(And You’re Still in Control)</span>
              </h1>
              
              <p className="text-xl md:text-2xl text-muted-foreground max-w-lg leading-relaxed">
                The first virtual assistant service where AI and humans work together—so you get the speed of automation with the judgment of real people.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-5 pt-4">
                <Button size="lg" className="rounded-full text-lg h-16 px-10 bg-primary hover:bg-primary/90 shadow-xl shadow-primary/25 hover:scale-105 transition-all duration-300">
                  Get Started Free <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
                <Link href="/services">
                  <Button variant="outline" size="lg" className="rounded-full text-lg h-16 px-10 border-2 hover:bg-muted/50 transition-colors">
                    See How It Works
                  </Button>
                </Link>
              </div>

              <div className="flex items-center space-x-6 pt-6 text-sm font-medium text-muted-foreground">
                <div className="flex items-center">
                  <CheckCircle2 className="w-5 h-5 text-green-500 mr-2" /> No Contract
                </div>
                <div className="flex items-center">
                  <CheckCircle2 className="w-5 h-5 text-green-500 mr-2" /> 14-Day Free Trial
                </div>
                <div className="flex items-center">
                  <CheckCircle2 className="w-5 h-5 text-green-500 mr-2" /> Cancel Anytime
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
                 <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-8">
                   <div className="text-white space-y-2">
                     <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                        <p className="text-sm font-medium opacity-90 uppercase tracking-widest">Active Session</p>
                     </div>
                     <p className="text-lg font-semibold backdrop-blur-md bg-white/10 inline-block px-4 py-2 rounded-lg border border-white/10">
                        Agent AI-04 processing data • Human Review pending
                     </p>
                   </div>
                 </div>
              </div>
              
              {/* Floating Cards */}
              <div className="absolute -bottom-8 -left-8 bg-card p-5 rounded-2xl shadow-2xl border border-border/50 max-w-[220px] animate-bounce-slow hidden md:block">
                <div className="flex items-center space-x-4 mb-2">
                  <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                    <Zap className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Productivity</p>
                    <p className="font-bold text-xl text-foreground">+73% Increase</p>
                  </div>
                </div>
              </div>

              <div className="absolute -top-8 -right-8 bg-card p-5 rounded-2xl shadow-2xl border border-border/50 max-w-[220px] animate-bounce-slow delay-1000 hidden md:block">
                <div className="flex items-center space-x-4 mb-2">
                  <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Response Time</p>
                    <p className="font-bold text-xl text-foreground">&lt; 5 Minutes</p>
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
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">Why WKM Beats Traditional VAs</h2>
            <p className="text-xl text-muted-foreground">Stop waiting for humans to do robot work. We combine the best of both worlds.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto items-stretch">
            {/* The Old Way */}
            <div className="bg-card p-10 rounded-3xl border border-border/60 shadow-sm opacity-90 hover:opacity-100 transition-all duration-300 hover:shadow-lg">
              <h3 className="text-2xl font-bold mb-8 flex items-center text-muted-foreground">
                <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center mr-4">
                    <span className="w-3 h-3 rounded-full bg-gray-400"></span>
                </div>
                Traditional VAs
              </h3>
              <ul className="space-y-8">
                <li className="flex items-start">
                  <Clock className="w-6 h-6 text-red-400 mr-4 mt-1 flex-shrink-0" />
                  <div>
                    <strong className="block text-lg font-semibold text-foreground mb-1">Slow Responses</strong>
                    <span className="text-muted-foreground">Wait hours for email replies or scheduling confirmations.</span>
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="text-2xl mr-4 flex-shrink-0">😴</span>
                  <div>
                    <strong className="block text-lg font-semibold text-foreground mb-1">Limited Hours</strong>
                    <span className="text-muted-foreground">Only works 9-5. Urgent tasks wait until morning.</span>
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="text-2xl mr-4 flex-shrink-0">📉</span>
                  <div>
                    <strong className="block text-lg font-semibold text-foreground mb-1">Human Error</strong>
                    <span className="text-muted-foreground">Manual data entry leads to typos and mistakes.</span>
                  </div>
                </li>
              </ul>
            </div>

            {/* The WKM Way */}
            <div className="bg-white dark:bg-card p-10 rounded-3xl border-2 border-primary/20 shadow-2xl relative overflow-hidden transform hover:-translate-y-2 transition-transform duration-300">
              <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-primary to-secondary"></div>
              <div className="absolute top-0 right-0 p-4">
                  <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest">Recommended</span>
              </div>
              
              <h3 className="text-2xl font-bold mb-8 flex items-center text-primary">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mr-4 text-primary">
                    <Zap className="w-5 h-5 fill-primary" />
                </div>
                WKM Human-Agent Teams
              </h3>
              <ul className="space-y-8">
                <li className="flex items-start group">
                  <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center mr-4 mt-1 flex-shrink-0 group-hover:bg-green-200 transition-colors">
                      <CheckCircle2 className="w-4 h-4 text-green-600" />
                  </div>
                  <div>
                    <strong className="block text-lg font-semibold text-foreground mb-1">Instant Action</strong>
                    <span className="text-muted-foreground">AI drafts emails & schedules instantly. Humans approve complex tasks.</span>
                  </div>
                </li>
                <li className="flex items-start group">
                  <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center mr-4 mt-1 flex-shrink-0 group-hover:bg-green-200 transition-colors">
                      <CheckCircle2 className="w-4 h-4 text-green-600" />
                  </div>
                  <div>
                    <strong className="block text-lg font-semibold text-foreground mb-1">24/7 Coverage</strong>
                    <span className="text-muted-foreground">AI never sleeps. Critical tasks handled anytime.</span>
                  </div>
                </li>
                <li className="flex items-start group">
                   <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center mr-4 mt-1 flex-shrink-0 group-hover:bg-green-200 transition-colors">
                      <CheckCircle2 className="w-4 h-4 text-green-600" />
                  </div>
                  <div>
                    <strong className="block text-lg font-semibold text-foreground mb-1">Machine Precision</strong>
                    <span className="text-muted-foreground">99.2% accuracy on data entry and routine processing.</span>
                  </div>
                </li>
              </ul>
              
              <div className="mt-8 pt-6 border-t border-border">
                  <Button className="w-full bg-primary hover:bg-primary/90 rounded-xl h-12 text-lg">
                      Start Your Free Trial
                  </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof / Metrics */}
      <section className="py-24 bg-background border-y border-border">
        <div className="container mx-auto px-4">
           <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
             {[
               { label: "Productivity Increase", value: "73%", icon: Zap },
               { label: "Response Time", value: "< 5min", icon: Clock },
               { label: "Accuracy Rate", value: "99.2%", icon: ShieldCheck },
               { label: "Client Satisfaction", value: "4.9/5", icon: CheckCircle2 },
             ].map((stat, i) => (
               <div key={i} className="group p-6 rounded-2xl hover:bg-muted/30 transition-colors duration-300">
                 <div className="mx-auto w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mb-6 text-primary group-hover:scale-110 transition-transform duration-300">
                   <stat.icon size={28} />
                 </div>
                 <h4 className="text-5xl font-bold font-heading mb-2 text-foreground">{stat.value}</h4>
                 <p className="text-muted-foreground font-medium text-lg">{stat.label}</p>
               </div>
             ))}
           </div>
        </div>
      </section>
      
      {/* Features Grid */}
      <section className="py-24 bg-muted/20">
          <div className="container mx-auto px-4">
              <div className="text-center mb-16">
                  <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">Everything You Need to Scale</h2>
                  <p className="text-xl text-muted-foreground max-w-2xl mx-auto">Enterprise-grade capabilities with the simplicity of a single subscription.</p>
              </div>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                  {features.map((feature, i) => (
                      <div key={i} className="bg-background p-8 rounded-2xl border border-border/50 hover:shadow-lg hover:border-primary/20 transition-all duration-300">
                          <div className="w-12 h-12 bg-primary/5 rounded-xl flex items-center justify-center mb-6">
                              {feature.icon}
                          </div>
                          <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                          <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                      </div>
                  ))}
              </div>
          </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 relative overflow-hidden">
        {/* Animated background gradient */}
        <div className="absolute inset-0 bg-primary">
            <div className="absolute inset-0 bg-[url('/images/abstract-network.png')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
            <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-white/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2"></div>
            <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-secondary/20 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10 text-center text-primary-foreground">
          <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full text-sm font-medium border border-white/20 mb-8">
             <Sparkles className="w-4 h-4 text-secondary" />
             <span>Limited Time Offer</span>
          </div>
          
          <h2 className="text-5xl md:text-6xl font-heading font-bold mb-8 tracking-tight">Ready to upgrade your workflow?</h2>
          <p className="text-2xl opacity-90 mb-10 max-w-2xl mx-auto font-light">Join the future of work. Experience the power of Human-Agent teaming today.</p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Button size="lg" variant="secondary" className="rounded-full h-16 px-12 text-lg shadow-2xl hover:scale-105 transition-transform text-foreground font-bold">
                Get Started Now
              </Button>
              <Button size="lg" variant="outline" className="rounded-full h-16 px-12 text-lg border-2 border-white/30 hover:bg-white/10 hover:text-white backdrop-blur-sm bg-transparent text-white">
                Book a Demo
              </Button>
          </div>
        </div>
      </section>

    </div>
  );
}