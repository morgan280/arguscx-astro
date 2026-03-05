import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  BarChart3,
  UserCheck,
  Gauge,
  Heart,
  Zap,
  Handshake,
  LayoutDashboard,
  Target,
  Route,
  ArrowRight,
} from "lucide-react";

export default function Technology() {
  return (
    <div className="pt-20 pb-24">
      {/* Hero */}
      <section className="relative border-b overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/technology-hero.png"
            alt=""
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
        </div>
        <div className="relative z-10 container mx-auto px-4 py-24 md:py-32 text-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Badge className="mb-4 bg-white/20 text-white border-white/30 hover:bg-white/30 backdrop-blur-sm">
              Technology
            </Badge>
          </motion.div>
          <motion.h1
            className="text-4xl md:text-6xl font-heading font-bold mb-6 text-white"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            CX That Runs on Intelligence—Human and Digital
          </motion.h1>
          <motion.p
            className="text-xl text-white/90 max-w-3xl mx-auto mb-8"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Unlock better outcomes with technology that amplifies your team. We combine AI, analytics, and human expertise so every interaction is faster, smarter, and more consistent.
          </motion.p>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <Button asChild className="rounded-full bg-white text-primary hover:bg-white/90" size="lg">
              <Link href="/get-started">
                Discover how <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Data & Insights */}
      <section className="container mx-auto px-4 py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            className="relative rounded-2xl overflow-hidden border bg-muted/30 aspect-[16/10] min-h-[280px]"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <img
              src="/images/technology/data-insights.png"
              alt="Data and analytics dashboard"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </motion.div>
          <div>
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">Data & Insights</h2>
            <p className="text-lg text-primary font-medium mb-4">Turning data into winning strategies</p>
            <motion.p
              className="text-muted-foreground leading-relaxed mb-6"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              At argusCX, data isn’t just numbers—it’s what drives better decisions. Our analytics and AI help you see performance in real time, spot trends, and improve every customer touchpoint. We use machine learning and clear reporting so you get a single view of quality, efficiency, and satisfaction.
            </motion.p>
            <motion.p
              className="text-muted-foreground leading-relaxed"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              That’s where AI meets strategy: every data point becomes a step toward better CX and stronger operations.
            </motion.p>
          </div>
        </div>

        {/* Data & Insights – sub-cards */}
        <div className="grid md:grid-cols-3 gap-6 mt-16">
          {[
            {
              icon: UserCheck,
              title: "Presence & readiness",
              body: "We track availability and readiness in real time so you can manage capacity and keep service levels high.",
            },
            {
              icon: Gauge,
              title: "Productivity insights",
              body: "Interaction and queue analytics help us improve efficiency, agent performance, and the flow of every conversation.",
            },
            {
              icon: Heart,
              title: "Experience metrics",
              body: "We measure both customer and agent experience so you can improve quality and loyalty with evidence, not guesswork.",
            },
          ].map((item, i) => (
            <motion.div
              key={item.title}
              className="p-6 rounded-xl border bg-card hover:border-primary/20 transition-colors"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
            >
              <item.icon className="w-10 h-10 text-primary mb-4" />
              <h3 className="font-heading font-semibold text-lg mb-2">{item.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{item.body}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CX Transformation */}
      <section className="bg-muted/20 py-20 border-y">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="order-2 lg:order-1">
              <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">CX Transformation</h2>
              <p className="text-lg text-primary font-medium mb-4">Redefining connections through AI and human expertise</p>
              <motion.p
                className="text-muted-foreground leading-relaxed mb-8"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                We use AI to make every customer interaction smarter and more consistent. From personalization to predictive insights, we help you build loyalty and efficiency—so each touchpoint strengthens the relationship with your brand.
              </motion.p>
              <ul className="space-y-6">
                {[
                  {
                    icon: Zap,
                    title: "Elevating experiences",
                    body: "We bring together people, process, and technology so every interaction is clearer and more satisfying for your customers.",
                  },
                  {
                    icon: BarChart3,
                    title: "Data-driven decisions",
                    body: "Our ‘Analyze, understand, transform’ approach supports strategy with real data—so you get actionable insights and better outcomes.",
                  },
                  {
                    icon: Handshake,
                    title: "Innovative partnerships",
                    body: "We work with leading platforms and tools to design solutions that fit your business and the demands of your industry.",
                  },
                ].map((item, i) => (
                  <motion.li
                    key={item.title}
                    className="flex gap-4"
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <item.icon className="w-6 h-6 text-primary shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-heading font-semibold mb-1">{item.title}</h3>
                      <p className="text-sm text-muted-foreground">{item.body}</p>
                    </div>
                  </motion.li>
                ))}
              </ul>
            </div>
            <motion.div
              className="order-1 lg:order-2 relative rounded-2xl overflow-hidden border bg-muted/30 aspect-[4/3] min-h-[280px]"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <img
                src="/images/technology/cx-transformation.png"
                alt="CX transformation and AI"
                className="absolute inset-0 w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* CX Platform */}
      <section className="container mx-auto px-4 py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            className="relative rounded-2xl overflow-hidden border bg-muted/30 aspect-[16/10] min-h-[280px]"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <img
              src="/images/technology/cx-platform.png"
              alt="CX platform and tools"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </motion.div>
          <div>
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">CX Platform</h2>
            <p className="text-lg text-primary font-medium mb-4">The CX technology built for how you work</p>
            <motion.p
              className="text-muted-foreground leading-relaxed mb-8"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              Our platform brings together the capabilities you need in one place: AI, automation, and a knowledge base that keeps learning. With visibility and real-time feedback, we help you improve speed, accuracy, and satisfaction—so your team and your customers both win.
            </motion.p>
            <div className="space-y-6">
              {[
                {
                  icon: LayoutDashboard,
                  title: "360° customer view",
                  body: "We unify data from your systems into a single view of the customer, so you can anticipate needs before they’re stated.",
                },
                {
                  icon: Target,
                  title: "Customer prioritization",
                  body: "Our routing engine focuses on who matters most—using loyalty, history, and preference so VIPs and at-risk customers get the right attention.",
                },
                {
                  icon: Route,
                  title: "Automated routing",
                  body: "We manage chat, email, social, bots, and voice in one flow, matching each interaction to the right agent by skill and availability.",
                },
              ].map((item, i) => (
                <motion.div
                  key={item.title}
                  className="flex gap-4 p-4 rounded-lg border bg-card/50"
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                >
                  <item.icon className="w-6 h-6 text-primary shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-heading font-semibold mb-1">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.body}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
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
          <h2 className="text-xl font-heading font-bold mb-2">Ready to redefine what’s possible in your industry?</h2>
          <p className="text-muted-foreground mb-6">Let argusCX bring innovation and tailored solutions that fit your needs.</p>
          <Button asChild className="rounded-full bg-primary hover:bg-primary/90 text-primary-foreground" size="lg">
            <Link href="/contact">
              Contact us today <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </Button>
        </motion.div>
      </section>
    </div>
  );
}
