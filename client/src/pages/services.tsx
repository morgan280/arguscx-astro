import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check, Bot, User, ArrowRight } from "lucide-react";
import { Link } from "wouter";

export default function Services() {
  const services = [
    {
      title: "Administrative Support",
      description: "Stop drowning in busywork. Let AI handle the routine while humans manage the relationships.",
      icon: "⚡",
      tasks: [
        { name: "Calendar Management", ai: "Analyzes emails, finds slots, sends invites", human: "Resolves complex conflicts, prioritizes VIPs" },
        { name: "Email Management", ai: "Filters spam, drafts responses, tags priority", human: "Reviews drafts, handles sensitive replies" },
        { name: "Data Entry", ai: "Extracts data from docs/images instantly", human: "Verifies exceptions and quality control" },
      ]
    },
    {
      title: "Customer Support",
      description: "24/7 response times with the empathy of a real team.",
      icon: "🎧",
      tasks: [
        { name: "Inbound Queries", ai: "Answers FAQs instantly (shipping, pricing)", human: "Handles angry customers, refunds, complex issues" },
        { name: "Ticket Routing", ai: "Categorizes and assigns tickets in ms", human: "Oversees ticket flow and team performance" },
        { name: "Follow-ups", ai: "Schedules and sends satisfaction checks", human: "Analyzes feedback for strategic improvements" },
      ]
    },
    {
      title: "Sales Operations",
      description: "Fill your pipeline faster with automated outreach and human closing.",
      icon: "💼",
      tasks: [
        { name: "Lead Qualification", ai: "Scrapes data, scores leads based on criteria", human: "Focuses only on high-value qualified calls" },
        { name: "Outreach", ai: "Personalizes and sends drip campaigns", human: "Takes over when a prospect replies" },
        { name: "CRM Updates", ai: "Logs all activity automatically", human: "Manages deal strategy and negotiations" },
      ]
    }
  ];

  return (
    <div className="pt-20 pb-24">
      {/* Header */}
      <section className="bg-muted/30 py-20 border-b">
        <div className="container mx-auto px-4 text-center">
          <Badge className="mb-4 bg-primary/10 text-primary hover:bg-primary/20 border-primary/20">Our Services</Badge>
          <h1 className="text-4xl md:text-6xl font-heading font-bold mb-6">Smarter Services, <br/> Better Results</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            We don't just "do tasks." We build intelligent workflows that combine the speed of AI with human expertise.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="container mx-auto px-4 py-20">
        <div className="space-y-24">
          {services.map((service, index) => (
            <div key={index} className="grid lg:grid-cols-12 gap-12 items-start">
              
              {/* Service Description */}
              <div className="lg:col-span-4 lg:sticky lg:top-24">
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-4xl mb-6">
                  {service.icon}
                </div>
                <h2 className="text-3xl font-bold font-heading mb-4">{service.title}</h2>
                <p className="text-muted-foreground text-lg mb-8">{service.description}</p>
                <Button className="w-full sm:w-auto" asChild>
                  <Link href="/contact">Get Started <ArrowRight className="ml-2 w-4 h-4"/></Link>
                </Button>
              </div>

              {/* Comparison Cards */}
              <div className="lg:col-span-8 grid gap-6">
                {service.tasks.map((task, tIndex) => (
                  <Card key={tIndex} className="overflow-hidden border-muted hover:border-primary/50 transition-colors">
                    <CardHeader className="bg-muted/20 pb-4">
                      <CardTitle className="font-heading text-xl">{task.name}</CardTitle>
                    </CardHeader>
                    <CardContent className="p-0">
                      <div className="grid md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-border">
                        {/* AI Column */}
                        <div className="p-6 bg-blue-50/50 dark:bg-blue-950/10">
                          <div className="flex items-center mb-3 text-blue-600 dark:text-blue-400 font-semibold text-sm uppercase tracking-wider">
                            <Bot className="w-4 h-4 mr-2" /> AI Agent
                          </div>
                          <p className="text-foreground/90">{task.ai}</p>
                        </div>
                        {/* Human Column */}
                        <div className="p-6 bg-orange-50/50 dark:bg-orange-950/10">
                          <div className="flex items-center mb-3 text-orange-600 dark:text-orange-400 font-semibold text-sm uppercase tracking-wider">
                            <User className="w-4 h-4 mr-2" /> Human Expert
                          </div>
                          <p className="text-foreground/90">{task.human}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="container mx-auto px-4">
        <div className="bg-primary rounded-3xl p-12 text-center text-primary-foreground relative overflow-hidden">
          <div className="relative z-10 max-w-2xl mx-auto">
             <h2 className="text-3xl font-bold mb-6">Not sure what you need?</h2>
             <p className="text-lg opacity-90 mb-8">Talk to one of our workflow architects. We'll analyze your operations and build a custom hybrid plan.</p>
             <Button variant="secondary" size="lg" className="rounded-full">Book a Free Consultation</Button>
          </div>
        </div>
      </section>
    </div>
  );
}