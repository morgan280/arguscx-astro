import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Bot, User, ArrowRight, Calendar, Calculator, Megaphone, Briefcase, ShoppingCart, Headphones } from "lucide-react";
import { Link } from "wouter";

export default function Services() {
  const services = [
    {
      title: "Administrative Support",
      description: "Stop drowning in busywork. Let AI handle the routine while humans manage the relationships.",
      icon: <Calendar className="w-8 h-8" />,
      tasks: [
        { 
          name: "Calendar Management", 
          ai: "Analyzes emails, finds optimal time slots across time zones, sends initial booking options, handles rescheduling.", 
          human: "Prioritizes based on strategy, handles VIP scheduling personally, resolves complex multi-party conflicts." 
        },
        { 
          name: "Email Management", 
          ai: "Filters spam, categorizes by priority, drafts responses to routine inquiries, flags urgent items.", 
          human: "Handles sensitive communications, makes judgment calls on tone, manages relationship-critical emails." 
        },
        { 
          name: "Data Entry", 
          ai: "Extracts data from docs/images instantly, auto-populates spreadsheets, validates formatting.", 
          human: "Audits accuracy, handles non-standard formats, makes decisions on ambiguous data." 
        },
        { 
          name: "Travel Arrangements", 
          ai: "Searches flight options, hotel availability, rental cars, compiles comparison spreadsheets.", 
          human: "Makes final booking decisions based on preferences, handles changes/cancellations, resolves travel issues." 
        },
        { 
          name: "Document Preparation", 
          ai: "Formats documents, generates first drafts from templates, checks grammar/spelling.", 
          human: "Refines messaging, ensures brand consistency, handles complex formatting, makes strategic content decisions." 
        }
      ]
    },
    {
      title: "Customer Support",
      description: "24/7 response times with the empathy of a real team.",
      icon: <Headphones className="w-8 h-8" />,
      tasks: [
        { 
          name: "Inbound/Outbound Calls", 
          ai: "Handles common inquiries via chat/email, provides instant answers, routes complex calls intelligently.", 
          human: "Handles escalations, emotional situations, complex problem-solving, builds customer relationships." 
        },
        { 
          name: "Help Desk Support", 
          ai: "Troubleshoots common issues, guides through step-by-step fixes, creates tickets automatically.", 
          human: "Solves novel problems, liaises with technical teams, provides empathetic support for frustrated customers." 
        },
        { 
          name: "Order Processing", 
          ai: "Processes standard orders, sends confirmations, updates inventory, handles routine refunds.", 
          human: "Manages exceptions, resolves payment issues, handles high-value or custom orders." 
        },
        { 
          name: "CRM Management", 
          ai: "Auto-updates customer records, tags conversations, tracks engagement metrics, alerts on churn.", 
          human: "Manages key accounts personally, strategizes re-engagement, ensures data quality." 
        }
      ]
    },
    {
      title: "Marketing Support",
      description: "Scale your outreach and content without losing your authentic voice.",
      icon: <Megaphone className="w-8 h-8" />,
      tasks: [
        { 
          name: "Social Media", 
          ai: "Generates post drafts, schedules optimal posting times, monitors mentions/engagement.", 
          human: "Approves all posts, handles community engagement, manages brand crises, develops content strategy." 
        },
        { 
          name: "Content Creation", 
          ai: "Generates first drafts, suggests headlines, optimizes SEO, creates content calendars.", 
          human: "Refines messaging, ensures thought leadership quality, adapts content to audience." 
        },
        { 
          name: "Email Campaigns", 
          ai: "Segments audiences, personalizes content at scale, A/B tests subject lines, analyzes performance.", 
          human: "Develops campaign strategy, writes compelling copy, makes creative decisions." 
        },
        { 
          name: "Market Research", 
          ai: "Gathers data from multiple sources, compiles competitor analysis, tracks industry trends.", 
          human: "Analyzes implications, provides strategic recommendations, validates findings." 
        }
      ]
    },
    {
      title: "Bookkeeping & Finance",
      description: "Real-time financial visibility with audit-ready accuracy.",
      icon: <Calculator className="w-8 h-8" />,
      tasks: [
        { 
          name: "Invoice Management", 
          ai: "Generates invoices from templates, sends automated reminders, tracks payment status.", 
          human: "Handles disputed invoices, negotiates payment terms, manages client relationships." 
        },
        { 
          name: "Expense Tracking", 
          ai: "Categorizes expenses automatically, extracts data from receipts, flags policy violations.", 
          human: "Reviews anomalies, makes judgment calls on categorization, ensures compliance." 
        },
        { 
          name: "Financial Reporting", 
          ai: "Generates standard reports, creates visualizations, tracks KPIs, monitors budgets vs. actuals.", 
          human: "Interprets financial trends, provides strategic recommendations, prepares board-level summaries." 
        }
      ]
    },
    {
      title: "Project Management",
      description: "Keep projects on track with automated coordination and human leadership.",
      icon: <Briefcase className="w-8 h-8" />,
      tasks: [
        { 
          name: "Task Coordination", 
          ai: "Creates tasks from emails/meetings, assigns based on workload, sends reminders, tracks progress.", 
          human: "Prioritizes competing tasks, manages scope changes, resolves blockers, ensures quality outcomes." 
        }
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
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-6">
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
                          <p className="text-foreground/90 leading-relaxed">{task.ai}</p>
                        </div>
                        {/* Human Column */}
                        <div className="p-6 bg-orange-50/50 dark:bg-orange-950/10">
                          <div className="flex items-center mb-3 text-orange-600 dark:text-orange-400 font-semibold text-sm uppercase tracking-wider">
                            <User className="w-4 h-4 mr-2" /> Human Expert
                          </div>
                          <p className="text-foreground/90 leading-relaxed">{task.human}</p>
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