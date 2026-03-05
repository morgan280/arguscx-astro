import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import Services from "@/pages/services";
import Contact from "@/pages/contact";
import GetStarted from "@/pages/get-started";
import About from "@/pages/about";
import Industries from "@/pages/industries";
import WhyArgus from "@/pages/why-argus";
import Technology from "@/pages/technology";
import Careers from "@/pages/careers";
import Privacy from "@/pages/privacy";
import Terms from "@/pages/terms";
import ExperienceBlue from "@/pages/experience-blue";
import ExperienceRed from "@/pages/experience-red";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import { useLocation } from "wouter";
import { useEffect } from "react";

function ScrollToTop() {
  const [location] = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);
  return null;
}

// Wrapper to conditionally render layout (Nav/Footer)
function LayoutWrapper({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const isExperiencePage = location === "/" || location.startsWith("/experience-");
  
  // The new Home page and Experience pages have their own internal navigation/structure
  // So we only show the global Navbar/Footer on standard pages (Services, Contact, etc.)
  
  if (isExperiencePage) {
      return <>{children}</>;
  }

  return (
    <div className="min-h-screen bg-background font-sans antialiased">
      <Navbar />
      {children}
      <Footer />
    </div>
  );
}

function Router() {
  return (
    <>
      <ScrollToTop />
      <LayoutWrapper>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/services" component={Services} />
        <Route path="/contact" component={Contact} />
        <Route path="/get-started" component={GetStarted} />
        <Route path="/about" component={About} />
        <Route path="/industries" component={Industries} />
        <Route path="/why-argus" component={WhyArgus} />
        <Route path="/technology" component={Technology} />
        <Route path="/careers" component={Careers} />
        <Route path="/privacy" component={Privacy} />
        <Route path="/terms" component={Terms} />
        <Route path="/experience-blue" component={ExperienceBlue} />
        <Route path="/experience-red" component={ExperienceRed} />
        <Route component={NotFound} />
      </Switch>
    </LayoutWrapper>
    </>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;