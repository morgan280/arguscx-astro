import { Badge } from "@/components/ui/badge";

export default function Terms() {
  return (
    <div className="pt-20 pb-24">
      <section className="bg-muted/30 py-12 border-b">
        <div className="container mx-auto px-4">
          <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">Legal</Badge>
          <h1 className="text-4xl md:text-5xl font-heading font-bold">Terms of Service</h1>
          <p className="text-muted-foreground mt-2">Last updated: {new Date().toLocaleDateString("en-US")}</p>
        </div>
      </section>

      <section className="container mx-auto px-4 py-12 max-w-3xl">
        <div className="prose prose-neutral dark:prose-invert max-w-none space-y-8 text-muted-foreground">
          <div>
            <h2 className="text-xl font-heading font-bold text-foreground mb-2">1. Acceptance of Terms</h2>
            <p>
              By accessing or using the argusCX website and any related services (including our Business Process 
              Outsourcing and customer experience offerings), you agree to be bound by these Terms of Service. 
              If you do not agree, please do not use our site or services.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-heading font-bold text-foreground mb-2">2. Description of Services</h2>
            <p>
              argusCX provides BPO and CX solutions, which may include customer support, back-office processing, 
              contact center operations, and related advisory or technology-enabled services. Specific scope, 
              deliverables, and terms are set out in separate service agreements or statements of work agreed 
              with clients.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-heading font-bold text-foreground mb-2">3. Use of the Website</h2>
            <p>
              You may use our website for lawful purposes only. You may not attempt to gain unauthorized access 
              to our systems or data, transmit harmful code, or use the site in any way that could damage or 
              impair our services or others’ use of them. Content on the site is for general information; 
              it does not constitute professional or legal advice.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-heading font-bold text-foreground mb-2">4. Submissions and Get-Started Forms</h2>
            <p>
              Information you submit through our contact or get-started forms is used to respond to your inquiry 
              and, with your consent, to provide information about our services. By submitting, you confirm that 
              you have the authority to provide such information and that it is accurate. Our use of personal 
              data is further described in our Privacy Policy.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-heading font-bold text-foreground mb-2">5. Intellectual Property</h2>
            <p>
              The argusCX name, logo, and all content on this website are owned by argusCX or its licensors. 
              You may not copy, modify, or use our trademarks or content without prior written permission.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-heading font-bold text-foreground mb-2">6. Limitation of Liability</h2>
            <p>
              To the fullest extent permitted by law, argusCX shall not be liable for any indirect, incidental, 
              special, or consequential damages arising from your use of the website or any reliance on its content. 
              Liability for our BPO/CX services is governed by the applicable service agreement.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-heading font-bold text-foreground mb-2">7. Changes and Contact</h2>
            <p>
              We may update these Terms at any time by posting a revised version on this page. Your continued 
              use of the site after changes constitutes acceptance. For questions about these Terms or our 
              services, please contact us through the Contact page.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
