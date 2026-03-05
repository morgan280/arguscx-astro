import { Badge } from "@/components/ui/badge";

export default function Privacy() {
  return (
    <div className="pt-20 pb-24">
      <section className="bg-muted/30 py-12 border-b">
        <div className="container mx-auto px-4">
          <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">Legal</Badge>
          <h1 className="text-4xl md:text-5xl font-heading font-bold">Privacy Policy</h1>
          <p className="text-muted-foreground mt-2">Last updated: {new Date().toLocaleDateString("en-US")}</p>
        </div>
      </section>

      <section className="container mx-auto px-4 py-12 max-w-3xl">
        <div className="prose prose-neutral dark:prose-invert max-w-none space-y-8 text-muted-foreground">
          <div>
            <h2 className="text-xl font-heading font-bold text-foreground mb-2">1. Introduction</h2>
            <p>
              argusCX (“we,” “our,” or “us”) provides Business Process Outsourcing (BPO) and customer experience (CX) 
              services. This Privacy Policy explains how we collect, use, disclose, and protect information when you 
              use our website and services, including when you submit inquiries, use our contact or get-started forms, 
              or engage our BPO/CX delivery teams.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-heading font-bold text-foreground mb-2">2. Information We Collect</h2>
            <p className="mb-2">We may collect:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Contact and identity information (name, email, company, phone) when you fill out forms or contact us</li>
              <li>Usage data (pages visited, time on site) to improve our website</li>
              <li>Information you provide in connection with our BPO/CX services (e.g., support tickets, feedback)</li>
              <li>Data necessary to perform services on your behalf, as agreed in our service agreements</li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-heading font-bold text-foreground mb-2">3. How We Use Your Information</h2>
            <p>
              We use collected information to respond to your requests, provide and improve our BPO and CX services, 
              send relevant communications, comply with legal obligations, and protect our rights. We do not sell your 
              personal information. We may share data with trusted service providers who assist our operations, 
              subject to confidentiality and data protection commitments.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-heading font-bold text-foreground mb-2">4. Data Security & Retention</h2>
            <p>
              We implement appropriate technical and organizational measures to protect your data. We retain 
              information only as long as needed for the purposes described in this policy or as required by law. 
              For BPO/CX delivery, retention may be governed by client agreements and applicable regulations.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-heading font-bold text-foreground mb-2">5. Your Rights</h2>
            <p>
              Depending on your location, you may have rights to access, correct, delete, or restrict processing of 
              your personal data, or to object to certain processing. To exercise these rights or ask questions about 
              our privacy practices, contact us using the details on our Contact page.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-heading font-bold text-foreground mb-2">6. Changes</h2>
            <p>
              We may update this Privacy Policy from time to time. We will post the updated policy on this page 
              and update the “Last updated” date. Continued use of our website or services after changes constitutes 
              acceptance of the revised policy.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
