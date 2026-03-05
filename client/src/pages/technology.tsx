import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AnimatedTechBackground } from "@/components/AnimatedTechBackground";
import { BlockchainNetworkOverlay } from "@/components/BlockchainNetworkOverlay";
import { ArrowRight } from "lucide-react";

/**
 * Technology page: hero with globe image + living blockchain/network overlay,
 * then full-page animated tech background and content.
 */
export default function Technology() {
  return (
    <div className="relative min-h-screen pt-20 pb-24">
      {/* Hero: full viewport — base image + blockchain/network overlay */}
      <section className="relative h-[100dvh] min-h-[560px] w-full overflow-hidden border-b">
        {/* Base: globe/space image */}
        <div className="absolute inset-0 z-0">
          <img
            src="/images/technology-hero.png"
            alt=""
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
        </div>
        {/* Overlay: living blockchain/network (cyan nodes, lines, packets, blocks, pulses) */}
        <div className="absolute inset-0 z-[1]">
          <BlockchainNetworkOverlay />
        </div>
        {/* Hero content */}
        <div className="relative z-10 flex h-full min-h-[560px] flex-col items-center justify-center px-4 text-center">
          <Badge className="mb-4 bg-white/20 text-white border-white/30 backdrop-blur-sm">
            Technology
          </Badge>
          <h1 className="text-4xl font-heading font-bold text-white md:text-6xl">
            CX That Runs on Intelligence—Human and Digital
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-xl text-white/90">
            Unlock better outcomes with technology that amplifies your team. We combine AI, analytics, and human expertise so every interaction is faster, smarter, and more consistent.
          </p>
          <Button
            asChild
            className="mt-8 rounded-full bg-white text-primary hover:bg-white/90"
            size="lg"
          >
            <Link href="/get-started">
              Discover how <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Full-page animated tech background (below hero) */}
      <div className="fixed inset-0 -z-10 bg-background">
        <AnimatedTechBackground
          opacity={0.35}
          lineColor="rgba(99, 102, 241, 0.5)"
        />
      </div>

      {/* Page content — add Data & Insights, CX Transformation, CX Platform, CTA here */}
      <div className="relative z-10">
        <section className="container mx-auto px-4 py-12">
          <h2 className="text-2xl font-heading font-bold text-foreground">
            Technology
          </h2>
          <p className="mt-4 text-muted-foreground">
            Add your Data & Insights, CX Transformation, and CX Platform sections here.
          </p>
        </section>
      </div>
    </div>
  );
}
