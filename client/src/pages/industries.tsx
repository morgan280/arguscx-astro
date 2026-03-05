import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Car,
  Landmark,
  Lightbulb,
  Zap,
  HeartPulse,
  ShieldCheck,
  Shield,
  Radio,
  ShoppingBag,
  Cpu,
  Phone,
  TrendingUp,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.06 },
  },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
};

const industries: {
  id: string;
  name: string;
  tagline: string;
  description: string;
  highlights: string[];
  icon: LucideIcon;
  accent: "primary" | "secondary";
}[] = [
  {
    id: "automotive",
    name: "Automotive",
    tagline: "Drive satisfaction at every touchpoint",
    description: "We power contact center and back-office CX for dealers, OEMs, and mobility brands. Our hybrid model keeps wait times down and resolution rates up.",
    highlights: ["Sales & service inquiries", "Parts & warranty support", "Fleet and B2B"],
    icon: Car,
    accent: "primary",
  },
  {
    id: "banking",
    name: "Banking & Finance",
    tagline: "Secure, compliant, human when it matters",
    description: "From retail banking to wealth management, we deliver BPO and CX that meet strict compliance while keeping customer conversations clear and empathetic.",
    highlights: ["Account & transaction support", "Fraud and dispute handling", "Digital onboarding"],
    icon: Landmark,
    accent: "secondary",
  },
  {
    id: "knowledge-expert",
    name: "Knowledge & Expert Services",
    tagline: "Turn data into decisions with expert-backed BPO",
    description: "We deliver research, analysis, and compliance support so your teams can act on clear intelligence. From market and regulatory research to business analysis and insights—expert operations without the overhead.",
    highlights: ["Research & market intelligence", "Business analysis & insights", "Regulatory & compliance research"],
    icon: Lightbulb,
    accent: "primary",
  },
  {
    id: "energy",
    name: "Energy & Utilities",
    tagline: "Keep the lights on for your customers",
    description: "Billing, outages, and program sign-ups—we handle high-volume utility CX so your in-house teams can focus on grid and operations.",
    highlights: ["Billing and payments", "Outage and field coordination", "Energy programs"],
    icon: Zap,
    accent: "secondary",
  },
  {
    id: "healthcare",
    name: "Healthcare & Compliance Operations",
    tagline: "Patient-first CX and compliant back-office at scale",
    description: "We deliver healthcare CX and compliance-focused BPO for payers, providers, and life sciences: contact center support, legal and compliance back-office, and collections and debt resolution—all built for HIPAA and regulatory requirements.",
    highlights: ["Healthcare CX", "Legal / Compliance back-office", "Collections & debt resolution"],
    icon: HeartPulse,
    accent: "primary",
  },
  {
    id: "insurance",
    name: "Insurance",
    tagline: "Claims and policies, handled with care",
    description: "Claims intake, policy servicing, and customer inquiries—delivered with the accuracy and empathy that insurance customers expect.",
    highlights: ["Claims and FNOL", "Policy servicing", "Underwriting support"],
    icon: ShieldCheck,
    accent: "secondary",
  },
  {
    id: "media",
    name: "Media",
    tagline: "Subscriber care that reduces churn",
    description: "Streaming, publishing, and entertainment brands use our CX to handle subscriptions, tech support, and retention—so content stays front and center.",
    highlights: ["Subscription and billing", "Technical support", "Retention and win-back"],
    icon: Radio,
    accent: "primary",
  },
  {
    id: "retail",
    name: "Retail & E‑Commerce",
    tagline: "Every order, every return, done right",
    description: "From first click to post-purchase, we scale your customer care and back-office so you can focus on merchandising and growth.",
    highlights: ["Order and delivery", "Returns and exchanges", "Loyalty and promotions"],
    icon: ShoppingBag,
    accent: "secondary",
  },
  {
    id: "technology",
    name: "Technology",
    tagline: "Support that scales with your product",
    description: "SaaS, hardware, and platform companies use our hybrid BPO for L1/L2 support, onboarding, and success—without the hiring spike.",
    highlights: ["Technical support", "Onboarding and adoption", "Billing and expansion"],
    icon: Cpu,
    accent: "primary",
  },
  {
    id: "telecom",
    name: "Telecom",
    tagline: "Connect your customers, not just lines",
    description: "Activations, troubleshooting, and retention for carriers and ISPs. We blend AI deflection with human escalation so CX stays strong at volume.",
    highlights: ["Activations and provisioning", "Troubleshooting", "Retention and upsell"],
    icon: Phone,
    accent: "secondary",
  },
  {
    id: "revenue-senior-ops",
    name: "Revenue & Senior Operations",
    tagline: "Scale revenue and senior talent without scaling headcount",
    description: "We support growth and operations with BPO and CX built for high-impact work: sales and retention, senior remote roles, and complex CX operations—so you keep quality and control while scaling.",
    highlights: ["Sales & retention", "Senior remote roles", "Complex CX operations"],
    icon: TrendingUp,
    accent: "primary",
  },
  {
    id: "trust-safety-risk",
    name: "Trust, Safety & Risk",
    tagline: "Protect your platform and your users",
    description: "We support brands and platforms with BPO and CX built for trust and safety: content moderation, compliance monitoring, and risk operations so you can scale without compromising safety or regulatory standards.",
    highlights: ["Content moderation", "Compliance monitoring support", "Policy enforcement and risk triage"],
    icon: Shield,
    accent: "secondary",
  },
];

export default function Industries() {
  return (
    <div className="pt-20 pb-24">
      {/* Hero */}
      <section className="bg-muted/30 py-20 border-b">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Badge className="mb-4 bg-primary/10 text-primary hover:bg-primary/20 border-primary/20">
              Industries Served
            </Badge>
          </motion.div>
          <motion.h1
            className="text-4xl md:text-6xl font-heading font-bold mb-6"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            BPO & CX Built for Your Industry
          </motion.h1>
          <motion.p
            className="text-xl text-muted-foreground max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            We deliver contact center and back-office support tailored to the rules, language, and expectations of your sector—so your customers get consistent, high-quality experiences at scale.
          </motion.p>
          <motion.p
            className="text-base text-muted-foreground max-w-2xl mx-auto mt-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            We create meaningful experiences through a human-centered approach: agility plus innovation so every interaction drives impact and growth.
          </motion.p>
        </div>
      </section>

      {/* Industry cards */}
      <section className="container mx-auto px-4 py-20">
        <motion.div
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
        >
          {industries.map((industry) => (
            <motion.div key={industry.id} variants={item}>
              <motion.div
                className="group h-full rounded-2xl border border-border bg-card overflow-hidden transition-shadow hover:shadow-lg hover:shadow-primary/5 hover:border-primary/30"
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 300, damping: 24 }}
              >
                <div className={`p-6 md:p-8 border-b border-border/50 ${industry.accent === "primary" ? "bg-primary/5" : "bg-secondary/5"}`}>
                  <motion.div
                    className={`w-14 h-14 rounded-xl flex items-center justify-center mb-5 ${industry.accent === "primary" ? "bg-primary/10 text-primary" : "bg-secondary/10 text-secondary"}`}
                    whileHover={{ scale: 1.08, rotate: 4 }}
                    transition={{ type: "spring", stiffness: 400 }}
                  >
                    <industry.icon className="w-7 h-7" strokeWidth={1.8} />
                  </motion.div>
                  <h2 className="text-xl font-heading font-bold text-foreground mb-1">{industry.name}</h2>
                  <p className={`text-sm font-medium mb-3 ${industry.accent === "primary" ? "text-primary" : "text-secondary"}`}>{industry.tagline}</p>
                  <p className="text-muted-foreground text-sm leading-relaxed">{industry.description}</p>
                </div>
                <div className="p-6 md:p-8 pt-4">
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    {industry.highlights.map((h, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${industry.accent === "primary" ? "bg-primary" : "bg-secondary"}`} />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          className="mt-20 rounded-2xl border border-border bg-muted/30 py-12 px-6 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-muted-foreground mb-6">Ready to elevate CX in your industry?</p>
          <Button asChild className="rounded-full bg-primary hover:bg-primary/90 text-primary-foreground" size="lg">
            <Link href="/get-started">
              Get Started Free <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </Button>
        </motion.div>
      </section>
    </div>
  );
}
