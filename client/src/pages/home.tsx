import { Button } from "@/components/ui/button";
import { Link, useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ChevronRight, ChevronLeft } from "lucide-react";

export default function Home() {
  const [hoveredSide, setHoveredSide] = useState<"blue" | "red" | null>(null);
  const [, setLocation] = useLocation();

  return (
    <div className="h-screen w-screen bg-black overflow-hidden relative font-sans flex items-center justify-center">
      
      {/* Background Ambience */}
      <div className={`absolute inset-0 transition-opacity duration-1000 ${hoveredSide === 'blue' ? 'opacity-100' : 'opacity-0'}`}>
          <div className="absolute inset-0 bg-[url('/images/bg-blue.png')] bg-cover bg-center opacity-20"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/30 to-black"></div>
      </div>
      <div className={`absolute inset-0 transition-opacity duration-1000 ${hoveredSide === 'red' ? 'opacity-100' : 'opacity-0'}`}>
          <div className="absolute inset-0 bg-[url('/images/bg-red.png')] bg-cover bg-center opacity-20"></div>
          <div className="absolute inset-0 bg-gradient-to-l from-red-900/30 to-black"></div>
      </div>

      {/* Main Content Container */}
      <div className="relative z-30 w-full max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 h-full items-center pointer-events-none">
        
        {/* Left Side (Blue/Tech) */}
        <div 
            className="h-full flex flex-col justify-center items-center md:items-start p-8 md:p-16 relative group cursor-pointer pointer-events-auto"
            onMouseEnter={() => setHoveredSide("blue")}
            onMouseLeave={() => setHoveredSide(null)}
            onClick={() => setLocation("/experience-blue")}
        >
            <div className={`absolute inset-0 transition-opacity duration-500 ${hoveredSide === 'blue' ? 'opacity-100' : 'opacity-0'}`}></div>
            
            <motion.div 
                className="relative z-10 text-center md:text-left"
                animate={{ scale: hoveredSide === 'blue' ? 1.05 : 1, x: hoveredSide === 'blue' ? 20 : 0 }}
                transition={{ duration: 0.4 }}
            >
                <h2 className={`text-4xl md:text-6xl font-heading font-black mb-4 transition-colors duration-300 drop-shadow-2xl ${hoveredSide === 'blue' ? 'text-cyan-400' : 'text-gray-500'}`}>
                    INTELLIGENT<br/>EFFICIENCY
                </h2>
                <p className="text-gray-300 font-medium max-w-sm mb-8 drop-shadow-md bg-black/30 backdrop-blur-sm p-4 rounded-lg border border-white/5">
                    Unmatched precision and infinite scale, near zero latency
                </p>
                <div className={`flex items-center text-cyan-400 font-mono text-sm tracking-widest transition-opacity duration-300 bg-black/50 px-4 py-2 rounded-full inline-flex border border-cyan-500/30 ${hoveredSide === 'blue' ? 'opacity-100' : 'opacity-0'}`}>
                    ENTER SYSTEM <ChevronRight className="ml-2 w-4 h-4 animate-pulse" />
                </div>
            </motion.div>
        </div>

        {/* Right Side (Red/Human) */}
        <div 
            className="h-full flex flex-col justify-center items-center md:items-end p-8 md:p-16 relative group cursor-pointer pointer-events-auto"
            onMouseEnter={() => setHoveredSide("red")}
            onMouseLeave={() => setHoveredSide(null)}
            onClick={() => setLocation("/experience-red")}
        >
            <div className={`absolute inset-0 transition-opacity duration-500 ${hoveredSide === 'red' ? 'opacity-100' : 'opacity-0'}`}></div>
            
            <motion.div 
                className="relative z-10 text-center md:text-right"
                animate={{ scale: hoveredSide === 'red' ? 1.05 : 1, x: hoveredSide === 'red' ? -20 : 0 }}
                transition={{ duration: 0.4 }}
            >
                <h2 className={`text-4xl md:text-6xl font-heading font-black mb-4 transition-colors duration-300 drop-shadow-2xl ${hoveredSide === 'red' ? 'text-orange-500' : 'text-gray-500'}`}>
                    AMPLIFIED<br/>HUMAN
                </h2>
                <p className="text-gray-300 font-medium max-w-sm ml-auto mb-8 drop-shadow-md bg-black/30 backdrop-blur-sm p-4 rounded-lg border border-white/5">
                    Judgement, insight and Radical Empathy
                </p>
                <div className={`flex items-center justify-end text-orange-500 font-sans text-sm tracking-widest transition-opacity duration-300 bg-black/50 px-4 py-2 rounded-full inline-flex border border-orange-500/30 ${hoveredSide === 'red' ? 'opacity-100' : 'opacity-0'}`}>
                    CONNECT NOW <ChevronLeft className="ml-2 w-4 h-4 animate-pulse" />
                </div>
            </motion.div>
        </div>

      </div>

      {/* Center Globe/Divider */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none z-20">
         <motion.div 
            className="w-[300px] h-[300px] md:w-[600px] md:h-[600px] rounded-full relative"
            animate={{ 
                rotate: hoveredSide === 'blue' ? -5 : hoveredSide === 'red' ? 5 : 0,
                scale: hoveredSide ? 1.1 : 1
            }}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
         >
             <img 
                src="/images/globe-split.png" 
                alt="arguscx Globe" 
                className="w-full h-full object-contain drop-shadow-[0_0_50px_rgba(255,255,255,0.1)]" 
             />
             
             {/* Center Label */}
             <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-black/80 backdrop-blur-md border border-white/10 px-6 py-2 rounded-full text-white font-bold tracking-widest text-sm whitespace-nowrap">
                 CHOOSE YOUR PATH
             </div>
         </motion.div>
      </div>

      {/* Branding Overlay */}
      <div className="absolute top-8 left-0 w-full flex justify-center z-30 pointer-events-none">
          <img src="/images/arguscx-logo-transparent.png" alt="arguscx" className="h-[3.575rem] w-auto bg-transparent" />
      </div>
      
      <div className="absolute bottom-8 left-0 w-full text-center z-30 pointer-events-none">
          <p className="text-sm text-white/20">The Unified Operating System for Work</p>
      </div>

    </div>
  );
}