import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Heart, Globe, TrendingUp, ArrowRight } from "lucide-react";

export default function Careers() {
  const values = [
    {
      title: "Customer-obsessed",
      description: "We hire people who care about the end-customer. Every role here touches CX in some way.",
      icon: Heart,
    },
    {
      title: "Global mindset",
      description: "Our teams and clients span time zones. We value communication, flexibility, and cultural awareness.",
      icon: Globe,
    },
    {
      title: "Grow with us",
      description: "BPO and CX are evolving fast. We invest in training, tools, and career paths so you can grow.",
      icon: TrendingUp,
    },
  ];

  return (
    <div className="pt-20 pb-24">
      <section className="bg-muted/30 py-20 border-b">
        <div className="container mx-auto px-4 text-center">
          <Badge className="mb-4 bg-primary/10 text-primary hover:bg-primary/20 border-primary/20">Careers</Badge>
          <h1 className="text-4xl md:text-6xl font-heading font-bold mb-6">Build Your Career in BPO & CX</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Join a team that’s redefining how businesses deliver customer experience. 
            We’re looking for people who want to work at the intersection of technology and human connection.
          </p>
        </div>
      </section>

      <section className="container mx-auto px-4 py-20">
        <div className="max-w-3xl mx-auto space-y-12">
          <div>
            <h2 className="text-2xl font-heading font-bold mb-4">Why Work With Us</h2>
            <p className="text-muted-foreground leading-relaxed mb-8">
              argusCX sits at the heart of the BPO and customer experience industry. Our hybrid model 
              means you’ll work alongside AI tools that handle routine volume while you focus on the 
              conversations and decisions that truly matter. Whether you’re in customer support, 
              back-office operations, quality, or leadership, you’ll be part of a company that 
              values both efficiency and the human touch.
            </p>
            <div className="grid gap-4">
              {values.map((v) => (
                <Card key={v.title}>
                  <CardContent className="flex gap-4 p-6">
                    <v.icon className="w-8 h-8 text-primary shrink-0" />
                    <div>
                      <h3 className="font-semibold mb-1">{v.title}</h3>
                      <p className="text-muted-foreground text-sm">{v.description}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-heading font-bold mb-4">What We Look For</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Ideal candidates have experience or strong interest in contact center operations, 
              customer success, or back-office BPO. We value clear communication, empathy, 
              attention to detail, and comfort with technology. Fluency in English is required; 
              additional languages are a plus for our global CX delivery.
            </p>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row gap-4">
            <Button asChild className="rounded-full">
              <Link href="/contact">Contact Us About Roles <ArrowRight className="ml-2 w-4 h-4" /></Link>
            </Button>
            <Button variant="outline" asChild className="rounded-full">
              <Link href="/get-started">Get Started Free</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
