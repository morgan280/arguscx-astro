import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Target,
  Users,
  Sparkles,
  Scale,
  Zap,
  TrendingUp,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

export default function WhyArgus() {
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
              Why Argus
            </Badge>
          </motion.div>
          <motion.h1
            className="text-4xl md:text-6xl font-heading font-bold mb-6"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Human-Agent Teaming That Actually Delivers
          </motion.h1>
          <motion.p
            className="text-xl text-muted-foreground max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            We turn operations into outcomes. By pairing AI efficiency with human judgment, we help you scale CX and back-office without sacrificing quality—so every interaction builds trust and drives results.
          </motion.p>
        </div>
      </section>

      {/* Positioning statement */}
      <section className="container mx-auto px-4 py-16">
        <motion.div
          className="max-w-4xl mx-auto text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <blockquote className="text-2xl md:text-3xl font-heading font-semibold text-foreground leading-snug">
            “We’re not just a vendor. We’re your partner in building CX that customers remember and operations that scale.”
          </blockquote>
          <p className="mt-6 text-muted-foreground">
            Our mission is to make best-in-class customer experience and back-office support achievable for every business—through a culture of clarity, accountability, and continuous improvement.
          </p>
        </motion.div>
      </section>

      {/* Mission & values */}
      <section className="bg-muted/20 py-16 border-y">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto space-y-10">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
            >
              <h2 className="text-2xl font-heading font-bold mb-4">What We Stand For</h2>
              <p className="text-muted-foreground leading-relaxed">
                argusCX exists to close the gap between “good enough” and “exceptional.” We combine AI-powered workflows with trained, empowered people so you get speed and scale without losing the human touch. We’re built for leaders who refuse to choose between cost and quality—and for customers who deserve both.
              </p>
            </motion.div>
            <motion.div
              className="grid sm:grid-cols-3 gap-6"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.1 }}
            >
              <div className="p-5 rounded-xl border bg-card text-center">
                <Target className="w-8 h-8 text-primary mx-auto mb-3" />
                <h3 className="font-heading font-semibold mb-2">Clarity</h3>
                <p className="text-sm text-muted-foreground">Clear goals, clear metrics, and clear communication so nothing gets lost in translation.</p>
              </div>
              <div className="p-5 rounded-xl border bg-card text-center">
                <Scale className="w-8 h-8 text-primary mx-auto mb-3" />
                <h3 className="font-heading font-semibold mb-2">Accountability</h3>
                <p className="text-sm text-muted-foreground">We own outcomes. When we say it’s done, it’s done—and we back it with data.</p>
              </div>
              <div className="p-5 rounded-xl border bg-card text-center">
                <TrendingUp className="w-8 h-8 text-primary mx-auto mb-3" />
                <h3 className="font-heading font-semibold mb-2">Improvement</h3>
                <p className="text-sm text-muted-foreground">We iterate every day. Better processes, better training, better results—continuously.</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Innovation in practice */}
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-3xl mx-auto">
          <motion.h2
            className="text-2xl font-heading font-bold mb-6 text-center"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Innovation You Can Measure
          </motion.h2>
          <motion.p
            className="text-muted-foreground text-center mb-12 leading-relaxed"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            We don’t just talk about AI and automation—we deploy them where they add value. From intelligent routing and deflection to data-driven quality and forecasting, our tech stack is built to make every agent more effective and every customer interaction faster and more accurate. The result: efficiency that feels human, and quality that scales.
          </motion.p>
          <motion.div
            className="flex flex-wrap justify-center gap-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <span className="px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium">AI-assisted workflows</span>
            <span className="px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium">Real-time analytics</span>
            <span className="px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium">Omnichannel delivery</span>
            <span className="px-4 py-2 rounded-full bg-secondary/10 text-secondary text-sm font-medium">Human-in-the-loop</span>
          </motion.div>
        </div>
      </section>

      {/* Main advantages */}
      <section className="bg-muted/20 py-20 border-y">
        <div className="container mx-auto px-4">
          <motion.h2
            className="text-2xl md:text-3xl font-heading font-bold text-center mb-12"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Why Partner With argusCX
          </motion.h2>
          <motion.ul
            className="max-w-2xl mx-auto space-y-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            {[
              "Scale up or down as demand changes—no long-term lock-in, no overstaffing.",
              "Proven experience standing up and running operations across regions, languages, and work types.",
              "Advisory and execution in one place: we combine process design, technology, and delivery so you get a single accountable partner.",
              "Relentless focus on quality—auditable, measurable, and tied to your KPIs.",
              "Seamless CX across channels and languages so your brand sounds consistent everywhere.",
              "Better unit economics and operational efficiency so you invest in growth, not just support.",
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span className="text-muted-foreground">{item}</span>
              </li>
            ))}
          </motion.ul>
        </div>
      </section>

      {/* Why choose us - three pillars */}
      <section className="container mx-auto px-4 py-20">
        <motion.h2
          className="text-2xl font-heading font-bold text-center mb-12"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Why Choose Us
        </motion.h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <motion.div
            className="text-center p-6 rounded-2xl border bg-card hover:border-primary/30 transition-colors"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
          >
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <Sparkles className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-heading font-semibold mb-2">Focus on excellence</h3>
            <p className="text-sm text-muted-foreground">
              We push ourselves to improve every day so you can focus on what matters: growing your business and serving your customers.
            </p>
          </motion.div>
          <motion.div
            className="text-center p-6 rounded-2xl border bg-card hover:border-primary/30 transition-colors"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <Users className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-heading font-semibold mb-2">Human and close</h3>
            <p className="text-sm text-muted-foreground">
              A real person on the other end of the line still matters. Our teams are trained to listen, empathize, and resolve—so every customer feels heard.
            </p>
          </motion.div>
          <motion.div
            className="text-center p-6 rounded-2xl border bg-card hover:border-primary/30 transition-colors"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.2 }}
          >
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <Zap className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-heading font-semibold mb-2">Modern technology</h3>
            <p className="text-sm text-muted-foreground">
              We use proven tools and integrations so you get fast, secure, high-quality service—without the cost of building it yourself.
            </p>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-4 py-16">
        <motion.div
          className="rounded-2xl border border-border bg-muted/30 py-12 px-6 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-xl font-heading font-bold mb-2">Ready to elevate your customers’ experience?</h2>
          <p className="text-muted-foreground mb-6">Partner with argusCX for growth and exceptional service.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild className="rounded-full bg-primary hover:bg-primary/90 text-primary-foreground" size="lg">
              <Link href="/get-started">
                Get Started Free <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" className="rounded-full" size="lg">
              <Link href="/services">Explore our services</Link>
            </Button>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
