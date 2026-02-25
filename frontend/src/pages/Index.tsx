import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Scale, ChevronRight, FileText, Gavel, Languages, ShieldCheck } from 'lucide-react';

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Navigation Bar (Simple) */}
      <nav className="border-b bg-card/50 backdrop-blur-md sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <Scale className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="font-heading font-bold text-xl tracking-tight text-foreground">
              AI NyayBandhu
            </span>
          </div>
          <Button variant="ghost" onClick={() => navigate('/login')}>
            Login
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden gradient-hero">
        <div className="tricolor-stripe" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl md:text-6xl font-heading font-extrabold text-primary-foreground mb-6 leading-tight">
                AI NyayBandhu
              </h1>
              <h2 className="text-xl md:text-2xl font-heading font-medium text-primary-foreground/90 mb-8">
                Your AI-Powered Legal Assistant for Indian Citizens
              </h2>
              <p className="text-lg text-primary-foreground/80 mb-10 leading-relaxed">
                Empowering every citizen with accessible legal guidance, automated document drafting, and multi-language support. Navigate the Indian legal system with confidence.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  size="lg"
                  onClick={() => navigate('/login')}
                  className="h-14 px-8 text-lg font-bold bg-white text-primary hover:bg-white/90 shadow-xl"
                >
                  Get Started
                  <ChevronRight className="ml-2 h-5 w-5" />
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-heading font-bold mb-4">How We Help You</h2>
            <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <FeatureCard
              icon={<Scale className="h-6 w-6 text-saffron" />}
              title="Legal Guidance"
              description="Get step-by-step guidance on complex legal issues tailored to your situation."
              delay={0.1}
            />
            <FeatureCard
              icon={<FileText className="h-6 w-6 text-primary" />}
              title="Drafting Support"
              description="Automated drafting for FIRs, bail applications, and other legal documents."
              delay={0.2}
            />
            <FeatureCard
              icon={<Gavel className="h-6 w-6 text-indian-green" />}
              title="IPC Section Help"
              description="Easily find and understand relevant IPC sections for your case."
              delay={0.3}
            />
            <FeatureCard
              icon={<Languages className="h-6 w-6 text-primary" />}
              title="Multi-Language"
              description="Access all features in your preferred language (English, Hindi, Telugu, etc.)."
              delay={0.4}
            />
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1">
            <h2 className="text-3xl font-heading font-bold mb-6">Simple and Secure</h2>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <div className="mt-1 p-1 rounded-full bg-indian-green/10">
                  <ShieldCheck className="h-5 w-5 text-indian-green" />
                </div>
                <div>
                  <h4 className="font-bold">No Complex Verifications</h4>
                  <p className="text-muted-foreground text-sm">We've kept things simple for your privacy.</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="mt-1 p-1 rounded-full bg-primary/10">
                  <ShieldCheck className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-bold">Encrypted Data</h4>
                  <p className="text-muted-foreground text-sm">Your documents and descriptions are securely handled.</p>
                </div>
              </li>
            </ul>
          </div>
          <div className="flex-1 flex justify-center">
            <div className="relative w-72 h-72">
              <div className="absolute inset-0 bg-primary/5 rounded-full animate-pulse" />
              <div className="absolute inset-8 bg-primary/10 rounded-full" />
              <div className="absolute inset-16 bg-primary/20 rounded-full flex items-center justify-center shadow-inner">
                <Scale className="h-24 w-24 text-primary" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t bg-card">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm text-muted-foreground mb-4">
            AI NyayBandhu - Your Digital Legal Companion
          </p>
          <div className="flex justify-center gap-6 mb-8">
            <a href="#" className="text-xs text-muted-foreground hover:text-primary underline">Terms of Service</a>
            <a href="#" className="text-xs text-muted-foreground hover:text-primary underline">Privacy Policy</a>
          </div>
          <p className="text-[10px] text-muted-foreground uppercase tracking-widest">
            A Digital India Initiative | भारत सरकार
          </p>
        </div>
      </footer>
    </div>
  );
};

const FeatureCard = ({ icon, title, description, delay }: { icon: any, title: string, description: string, delay: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay }}
    className="bg-card border rounded-2xl p-6 shadow-sm hover:shadow-card transition-all"
  >
    <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center mb-4">
      {icon}
    </div>
    <h3 className="text-lg font-heading font-bold mb-2 text-foreground">{title}</h3>
    <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
  </motion.div>
);

export default Index;
