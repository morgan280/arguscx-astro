import { Link } from "wouter";

export default function Footer() {
  return (
    <footer className="bg-muted/30 border-t py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <Link href="/">
              <a className="flex items-center space-x-2 font-bold text-2xl font-heading tracking-tighter mb-4">
                <img src="/images/arguscx-logo-transparent.png" alt="argusCX" className="h-8 w-auto" />
                <span className="text-foreground sr-only">argusCX</span>
              </a>
            </Link>
            <p className="text-muted-foreground max-w-sm">
              The first virtual assistant service where AI and humans work together—superior speed, accuracy, and judgment.
            </p>
          </div>
          
          <div>
            <h3 className="font-bold mb-4 text-foreground">Company</h3>
            <ul className="space-y-2">
              <li><Link href="/"><a className="text-muted-foreground hover:text-primary transition-colors">Home</a></Link></li>
              <li><Link href="/services"><a className="text-muted-foreground hover:text-primary transition-colors">Services</a></Link></li>
              <li><Link href="/why-argus"><a className="text-muted-foreground hover:text-primary transition-colors">Why Argus</a></Link></li>
              <li><Link href="/technology"><a className="text-muted-foreground hover:text-primary transition-colors">Technology</a></Link></li>
              <li><Link href="/industries"><a className="text-muted-foreground hover:text-primary transition-colors">Industries Served</a></Link></li>
              <li><Link href="/about"><a className="text-muted-foreground hover:text-primary transition-colors">About Us</a></Link></li>
              <li><Link href="/careers"><a className="text-muted-foreground hover:text-primary transition-colors">Careers</a></Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-bold mb-4 text-foreground">Connect</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Twitter</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">LinkedIn</a></li>
              <li><Link href="/contact"><a className="text-muted-foreground hover:text-primary transition-colors">Contact Support</a></Link></li>
            </ul>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t flex flex-col md:flex-row justify-between items-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} argusCX. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link href="/privacy"><a className="hover:text-foreground">Privacy Policy</a></Link>
            <Link href="/terms"><a className="hover:text-foreground">Terms of Service</a></Link>
          </div>
        </div>
      </div>
    </footer>
  );
}