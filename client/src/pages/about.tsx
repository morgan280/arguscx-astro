import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Target, Users, Zap, Shield, ArrowRight } from "lucide-react";

export default function About() {
  return (
    <div className="pt-20 pb-24">
      <section className="bg-muted/30 py-20 border-b">
        <div className="container mx-auto px-4 text-center">
          <Badge className="mb-4 bg-primary/10 text-primary hover:bg-primary/20 border-primary/20">About argusCX</Badge>
          <h1 className="text-4xl md:text-6xl font-heading font-bold mb-6">BPO & CX, Reimagined</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            We’re a next-generation Business Process Outsourcing partner built for customer experience. 
            We combine AI speed with human judgment so your brand delivers consistently excellent CX at scale.
          </p>
        </div>
      </section>

      <section className="container mx-auto px-4 py-20">
        <div className="max-w-3xl mx-auto space-y-12">
          <div>
            <h2 className="text-2xl font-heading font-bold mb-4">Our Mission</h2>
            <p className="text-muted-foreground leading-relaxed">
              argusCX exists to make world-class customer experience accessible to every business. 
              Traditional BPO often forces a choice between cost and quality. We use a hybrid AI + human 
              model so you get 24/7 coverage, faster resolution, and the empathy and judgment that only 
              people provide—without the overhead of a fully human-only operation.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-heading font-bold mb-4">Why BPO & CX?</h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Customer experience is the main differentiator in crowded markets. Contact centers, 
              back-office support, and customer success teams are the front line. We specialize in 
              outsourcing these functions so you can focus on product and strategy while we handle 
              the operations that touch your customers every day.
            </p>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="flex gap-3 p-4 rounded-lg border bg-card">
                <Target className="w-6 h-6 text-primary shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold mb-1">Customer-First BPO</h3>
                  <p className="text-sm text-muted-foreground">Every process we run is designed around the end-customer experience, not just ticket volume.</p>
                </div>
              </div>
              <div className="flex gap-3 p-4 rounded-lg border bg-card">
                <Zap className="w-6 h-6 text-primary shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold mb-1">AI + Human Hybrid</h3>
                  <p className="text-sm text-muted-foreground">AI handles scale and speed; trained experts handle nuance, escalation, and brand voice.</p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-heading font-bold mb-4">What We Believe</h2>
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex gap-2"><Shield className="w-5 h-5 text-primary shrink-0" /> <span>Quality and compliance are non-negotiable in BPO—we build both into every workflow.</span></li>
              <li className="flex gap-2"><Users className="w-5 h-5 text-primary shrink-0" /> <span>Your customers deserve consistent, empathetic experiences regardless of channel or time zone.</span></li>
              <li className="flex gap-2"><Zap className="w-5 h-5 text-primary shrink-0" /> <span>Technology should augment people, not replace the human connection where it matters most.</span></li>
            </ul>
          </div>

          <div className="pt-8">
            <Button asChild className="rounded-full">
              <Link href="/get-started">Get Started Free <ArrowRight className="ml-2 w-4 h-4" /></Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
