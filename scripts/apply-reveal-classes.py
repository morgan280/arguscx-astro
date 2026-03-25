#!/usr/bin/env python3
"""Patch compiled bundle with scroll-reveal class names."""
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
JS = ROOT / "assets" / "index-DuTVTINJ.js"
DIST = ROOT / "dist" / "public" / "assets" / "index-DuTVTINJ.js"


def rep_all(d: str, old: str, new: str) -> str:
    while old in d:
        d = d.replace(old, new, 1)
    return d


def main():
    d = JS.read_text()

    # --- Multi-occur (exact counts verified in bundle) ---
    d = rep_all(
        d,
        'f.jsx("section",{className:"bg-muted/30 py-20 border-b",children:',
        'f.jsx("section",{className:"bg-muted/30 py-20 border-b reveal reveal-hero",children:',
    )
    d = rep_all(
        d,
        'className:"mb-4 bg-primary/10 text-primary hover:bg-primary/20 border-primary/20",children:',
        'className:"mb-4 bg-primary/10 text-primary hover:bg-primary/20 border-primary/20 reveal reveal-hero",children:',
    )
    d = rep_all(
        d,
        'f.jsx("section",{className:"container mx-auto px-4 py-16",children:',
        'f.jsx("section",{className:"container mx-auto px-4 py-16 reveal",children:',
    )
    d = rep_all(
        d,
        'f.jsx("section",{className:"bg-muted/20 py-20 border-y",children:',
        'f.jsx("section",{className:"bg-muted/20 py-20 border-y reveal",children:',
    )
    d = rep_all(
        d,
        'f.jsx("section",{className:"bg-muted/20 py-16 border-y",children:',
        'f.jsx("section",{className:"bg-muted/20 py-16 border-y reveal",children:',
    )

    # --- Single-occur patches (services grid + cards before generic section rep_all) ---
    singles = [
        (
            'f.jsx("section",{className:"container mx-auto px-4 py-20",children:f.jsx("div",{className:"space-y-24",children:t.map((i,s)=>f.jsxs("div",{className:"grid lg:grid-cols-12 gap-12 items-start",children:[',
            'f.jsx("section",{className:"container mx-auto px-4 py-20 reveal",children:f.jsx("div",{className:"space-y-24",children:t.map((i,s)=>f.jsxs("div",{className:"grid lg:grid-cols-12 gap-12 items-start reveal",children:[',
        ),
        (
            'f.jsxs(sa,{className:"overflow-hidden border-muted hover:border-primary/50 transition-colors",children:[',
            'f.jsxs(sa,{className:"overflow-hidden border-muted hover:border-primary/50 transition-colors"+(l%3===0?" reveal reveal-delay-1":l%3===1?" reveal reveal-delay-2":" reveal reveal-delay-3"),children:[',
        ),
        (
            'f.jsx("section",{className:"container mx-auto px-4",children:f.jsx("div",{className:"bg-primary rounded-3xl p-12 text-center text-primary-foreground relative overflow-hidden",children:f.jsxs("div",{className:"relative z-10 max-w-2xl mx-auto",children:[f.jsx("h2",{className:"text-3xl font-bold mb-6",children:"Not sure what you need?"}),f.jsx("p",{className:"text-lg opacity-90 mb-8",children:"Talk to one of our workflow architects. We\'ll analyze your operations and build a custom hybrid plan."}),f.jsx(st,{variant:"secondary",size:"lg",className:"rounded-full",children:"Book a Free Consultation"})]})})})',
            'f.jsx("section",{className:"w-full py-12 reveal",children:f.jsx("div",{className:"w-full bg-gradient-to-br from-cyan-950/40 to-blue-950/40 border-y border-white/10 py-12 px-4 md:px-8 text-center text-foreground relative overflow-hidden",children:f.jsxs("div",{className:"relative z-10 max-w-2xl mx-auto",children:[f.jsx("h2",{className:"text-3xl font-bold mb-6 reveal reveal-delay-1",children:"Not sure what you need?"}),f.jsx("p",{className:"text-lg text-muted-foreground mb-8 reveal reveal-delay-1",children:"Talk to one of our workflow architects. We\'ll analyze your operations and build a custom hybrid plan."}),f.jsx(st,{variant:"secondary",size:"lg",className:"rounded-full reveal reveal-delay-2 bg-gradient-to-r from-cyan-500 to-blue-500 text-white border-0 shadow-none hover:from-cyan-400 hover:to-blue-400",children:"Book a Free Consultation"})]})})})',
        ),
        (
            'f.jsxs("section",{className:"relative border-b overflow-hidden",children:',
            'f.jsxs("section",{className:"relative border-b overflow-hidden reveal reveal-hero",children:',
        ),
        (
            'className:"text-4xl md:text-6xl font-heading font-bold mb-6",initial:{opacity:0,y:16},animate:{opacity:1,y:0},transition:{duration:.5,delay:.1},children:',
            'className:"text-4xl md:text-6xl font-heading font-bold mb-6 reveal reveal-hero",initial:{opacity:0,y:16},animate:{opacity:1,y:0},transition:{duration:.5,delay:.1},children:',
        ),
        (
            'className:"text-4xl md:text-6xl font-heading font-bold mb-6 text-white",initial:{opacity:0,y:16},animate:{opacity:1,y:0},transition:{duration:.5,delay:.1},children:',
            'className:"text-4xl md:text-6xl font-heading font-bold mb-6 text-white reveal reveal-hero",initial:{opacity:0,y:16},animate:{opacity:1,y:0},transition:{duration:.5,delay:.1},children:',
        ),
        (
            'className:"text-xl text-muted-foreground max-w-3xl mx-auto",initial:{opacity:0,y:16},animate:{opacity:1,y:0},transition:{duration:.5,delay:.2},children:',
            'className:"text-xl text-muted-foreground max-w-3xl mx-auto reveal reveal-hero reveal-delay-1",initial:{opacity:0,y:16},animate:{opacity:1,y:0},transition:{duration:.5,delay:.2},children:',
        ),
        (
            'className:"text-base text-muted-foreground max-w-2xl mx-auto mt-4",initial:{opacity:0},animate:{opacity:1},transition:{duration:.5,delay:.3},children:',
            'className:"text-base text-muted-foreground max-w-2xl mx-auto mt-4 reveal reveal-hero reveal-delay-1",initial:{opacity:0},animate:{opacity:1},transition:{duration:.5,delay:.3},children:',
        ),
        (
            'className:"text-xl text-white/90 max-w-3xl mx-auto mb-8",initial:{opacity:0,y:16},animate:{opacity:1,y:0},transition:{duration:.5,delay:.2},children:',
            'className:"text-xl text-white/90 max-w-3xl mx-auto mb-8 reveal reveal-hero reveal-delay-1",initial:{opacity:0,y:16},animate:{opacity:1,y:0},transition:{duration:.5,delay:.2},children:',
        ),
        (
            'f.jsx(de.div,{initial:{opacity:0},animate:{opacity:1},transition:{delay:.4},children:f.jsx(st,{asChild:!0,className:"rounded-full bg-white text-primary hover:bg-white/90",size:"lg",children:f.jsxs(Re,{href:"/get-started",',
            'f.jsx(de.div,{initial:{opacity:0},animate:{opacity:1},transition:{delay:.4},className:"reveal reveal-hero reveal-delay-2",children:f.jsx(st,{asChild:!0,className:"rounded-full bg-white text-primary hover:bg-white/90",size:"lg",children:f.jsxs(Re,{href:"/get-started",',
        ),
        (
            'className:"text-xl text-muted-foreground max-w-2xl mx-auto",children:`We don\'t just automate tasks; we craft intelligent ecosystems where machine precision meets nuanced human judgement.`',
            'className:"text-xl text-muted-foreground max-w-2xl mx-auto reveal reveal-hero reveal-delay-1",children:`We don\'t just automate tasks; we craft intelligent ecosystems where machine precision meets nuanced human judgement.`',
        ),
        (
            'className:"text-xl text-muted-foreground max-w-3xl mx-auto",children:"We\u2019re a next-generation Business Process Outsourcing partner built for customer experience. We combine AI speed with human judgment so your brand delivers consistently excellent CX at scale."',
            'className:"text-xl text-muted-foreground max-w-3xl mx-auto reveal reveal-hero reveal-delay-1",children:"We\u2019re a next-generation Business Process Outsourcing partner built for customer experience. We combine AI speed with human judgment so your brand delivers consistently excellent CX at scale."',
        ),
        (
            'f.jsxs("div",{className:"text-center mb-16",children:[f.jsx("h1",{className:"text-4xl md:text-5xl font-heading font-bold mb-4",children:"Get in Touch"}),f.jsx("p",{className:"text-xl text-muted-foreground",children:"Ready to build your hybrid team? We\'d love to hear from you."})]})',
            'f.jsxs("div",{className:"text-center mb-16 reveal reveal-hero",children:[f.jsx("h1",{className:"text-4xl md:text-5xl font-heading font-bold mb-4",children:"Get in Touch"}),f.jsx("p",{className:"text-xl text-muted-foreground reveal reveal-hero reveal-delay-1",children:"Ready to build your hybrid team? We\'d love to hear from you."})]})',
        ),
        (
            'f.jsxs(sa,{children:[f.jsxs(Hl,{children:[f.jsx(Pl,{children:"Send us a message"})',
            'f.jsxs(sa,{className:"reveal reveal-delay-1",children:[f.jsxs(Hl,{children:[f.jsx(Pl,{children:"Send us a message"})',
        ),
        (
            'f.jsxs("div",{className:"space-y-8",children:[f.jsxs("div",{children:[f.jsx("h3",{className:"text-2xl font-bold font-heading mb-6",children:"Contact Information"})',
            'f.jsxs("div",{className:"space-y-8 reveal reveal-delay-2",children:[f.jsxs("div",{children:[f.jsx("h3",{className:"text-2xl font-bold font-heading mb-6",children:"Contact Information"})',
        ),
        (
            'f.jsxs("div",{className:"text-center mb-12",children:[f.jsx("h1",{className:"text-4xl md:text-5xl font-heading font-bold mb-4",children:"Get Started Free"}),f.jsx("p",{className:"text-xl text-muted-foreground",children:"Enter your details and we\u2019ll be in touch soon."})]})',
            'f.jsxs("div",{className:"text-center mb-12 reveal reveal-hero",children:[f.jsx("h1",{className:"text-4xl md:text-5xl font-heading font-bold mb-4",children:"Book a Strategy Call"}),f.jsx("p",{className:"text-xl text-muted-foreground reveal reveal-hero reveal-delay-1",children:"Enter your details and we\u2019ll be in touch soon."})]})',
        ),
        (
            'f.jsxs(sa,{children:[f.jsxs(Hl,{children:[f.jsx(Pl,{children:"Your information"})',
            'f.jsxs(sa,{className:"reveal reveal-delay-1",children:[f.jsxs(Hl,{children:[f.jsx(Pl,{children:"Your information"})',
        ),
        (
            'IR.map(t=>f.jsx(de.div,{variants:WR,children:f.jsxs(de.div,{className:"group h-full rounded-2xl border border-border bg-card overflow-hidden transition-shadow hover:shadow-lg hover:shadow-primary/5 hover:border-primary/30",whileHover:{y:-4},transition:{type:"spring",stiffness:300,damping:24},children:[',
            'IR.map((t,rv)=>f.jsx(de.div,{variants:WR,children:f.jsxs(de.div,{className:"group h-full rounded-2xl border border-border bg-card overflow-hidden transition-shadow hover:shadow-lg hover:shadow-primary/5 hover:border-primary/30"+(rv%3===0?" reveal reveal-delay-1":rv%3===1?" reveal reveal-delay-2":" reveal reveal-delay-3"),whileHover:{y:-4},transition:{type:"spring",stiffness:300,damping:24},children:[',
        ),
        (
            'f.jsxs(de.div,{className:"mt-20 rounded-2xl border border-border bg-muted/30 py-12 px-6 text-center",initial:{opacity:0,y:20},whileInView:{opacity:1,y:0},viewport:{once:!0},transition:{duration:.5},children:[f.jsx("p",{className:"text-muted-foreground mb-6",children:"Ready to elevate CX in your industry?"}),f.jsx(st,{asChild:!0,className:"rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-white border-0 shadow-none",size:"lg",children:f.jsxs(Re,{href:"/get-started",children:["Get Started Free ",f.jsx(Ai,{className:"ml-2 w-4 h-4"})]})})]})',
            'f.jsxs(de.div,{className:"mt-20 rounded-2xl border border-white/10 bg-gradient-to-br from-cyan-950/40 to-blue-950/40 py-12 px-6 text-center reveal",initial:{opacity:0,y:20},whileInView:{opacity:1,y:0},viewport:{once:!0},transition:{duration:.5},children:[f.jsx("p",{className:"text-muted-foreground mb-6 reveal reveal-delay-1",children:"Ready to elevate CX in your industry?"}),f.jsx(st,{asChild:!0,className:"rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-white border-0 shadow-none reveal reveal-delay-2",size:"lg",children:f.jsxs(Re,{href:"/get-started",children:["Book a Strategy Call ",f.jsx(Ai,{className:"ml-2 w-4 h-4"})]})})]})',
        ),
        (
            'f.jsxs("div",{className:"p-5 rounded-xl border bg-card text-center",children:[f.jsx(zd,{className:"w-8 h-8 text-primary mx-auto mb-3"}),f.jsx("h3",{className:"font-heading font-semibold mb-2",children:"Clarity"})',
            'f.jsxs("div",{className:"p-5 rounded-xl border bg-card text-center reveal reveal-delay-1",children:[f.jsx(zd,{className:"w-8 h-8 text-primary mx-auto mb-3"}),f.jsx("h3",{className:"font-heading font-semibold mb-2",children:"Clarity"})',
        ),
        (
            'f.jsxs("div",{className:"p-5 rounded-xl border bg-card text-center",children:[f.jsx(JA,{className:"w-8 h-8 text-primary mx-auto mb-3"}),f.jsx("h3",{className:"font-heading font-semibold mb-2",children:"Accountability"})',
            'f.jsxs("div",{className:"p-5 rounded-xl border bg-card text-center reveal reveal-delay-2",children:[f.jsx(JA,{className:"w-8 h-8 text-primary mx-auto mb-3"}),f.jsx("h3",{className:"font-heading font-semibold mb-2",children:"Accountability"})',
        ),
        (
            'f.jsxs("div",{className:"p-5 rounded-xl border bg-card text-center",children:[f.jsx(kd,{className:"w-8 h-8 text-primary mx-auto mb-3"}),f.jsx("h3",{className:"font-heading font-semibold mb-2",children:"Improvement"})',
            'f.jsxs("div",{className:"p-5 rounded-xl border bg-card text-center reveal reveal-delay-3",children:[f.jsx(kd,{className:"w-8 h-8 text-primary mx-auto mb-3"}),f.jsx("h3",{className:"font-heading font-semibold mb-2",children:"Improvement"})',
        ),
    ]

    for old, new in singles:
        if old not in d:
            raise SystemExit(f"Missing patch:\n{old[:100]}...")
        d = d.replace(old, new, 1)

    # Remaining container sections (services list section already has reveal)
    d = rep_all(
        d,
        'f.jsx("section",{className:"container mx-auto px-4 py-20",children:',
        'f.jsx("section",{className:"container mx-auto px-4 py-20 reveal",children:',
    )
    d = rep_all(
        d,
        'f.jsxs("section",{className:"container mx-auto px-4 py-20",children:',
        'f.jsxs("section",{className:"container mx-auto px-4 py-20 reveal",children:',
    )

    # Static h1 heroes (services, about) — after motion patches to avoid double-count
    d = rep_all(
        d,
        'className:"text-4xl md:text-6xl font-heading font-bold mb-6",children:',
        'className:"text-4xl md:text-6xl font-heading font-bold mb-6 reveal reveal-hero",children:',
    )

    # Dark-theme CTA panels (technology + industry bottom strips; industries mt-20 handled above)
    d = rep_all(
        d,
        "border border-border bg-muted/30",
        "border border-white/10 bg-gradient-to-br from-cyan-950/40 to-blue-950/40",
    )

    d = d.replace(
        'f.jsx(st,{asChild:!0,className:"rounded-full bg-primary hover:bg-primary/90 text-primary-foreground",size:"lg",children:f.jsxs(Re,{href:"/contact",children:["Contact us today "',
        'f.jsx(st,{asChild:!0,className:"rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-white border-0 shadow-none",size:"lg",children:f.jsxs(Re,{href:"/contact",children:["Contact us today "',
        1,
    )

    JS.write_text(d)
    if DIST.exists():
        DIST.write_text(d)
    print("OK", len(d))


if __name__ == "__main__":
    main()
