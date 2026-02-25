import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/context/AuthContext';
import { Header } from '@/components/Header';
import { FeatureCard } from '@/components/FeatureCard';
import { emergencyHelplines } from '@/data/legalData';
import { Compass, FileText, Search, Shield, FileWarning, Building2, Phone, Scale } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Dashboard = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const { user, isLoading } = useAuth();

  useEffect(() => {
    if (!isLoading && !user) {
      navigate('/');
    }
  }, [user, isLoading, navigate]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="chakra-spinner" />
      </div>
    );
  }

  const quickActions = [
    { icon: Shield, label: t('knowYourRights'), href: '/legal-research?q=rights' },
    { icon: FileWarning, label: t('fileFIR'), href: '/document-generator?template=fir-draft' },
    { icon: Building2, label: t('legalAid'), href: '/legal-research?q=legal-aid' },
    { icon: Phone, label: t('emergency'), href: '#helplines' },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header showLogout />

      <main className="container mx-auto px-4 py-6 max-w-2xl">
        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-2xl font-heading font-bold text-foreground">
            {t('welcome')}, {user?.name.split('/')[0].trim().split(' ')[0]}! 👋
          </h1>
          <p className="text-muted-foreground mt-1">
            How can we help you today?
          </p>
        </motion.div>

        {/* Main Feature Cards */}
        <div className="space-y-4 mb-8">
          <FeatureCard
            icon={Compass}
            title={t('legalGuidance')}
            description={t('legalGuidanceDesc')}
            onClick={() => navigate('/legal-wizard')}
            variant="primary"
            delay={0.1}
          />

          <FeatureCard
            icon={FileText}
            title={t('documentGenerator')}
            description={t('documentGeneratorDesc')}
            onClick={() => navigate('/document-generator')}
            variant="saffron"
            delay={0.2}
          />

          <FeatureCard
            icon={Search}
            title={t('legalResearch')}
            description={t('legalResearchDesc')}
            onClick={() => navigate('/legal-research')}
            variant="green"
            delay={0.3}
          />
        </div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mb-8"
        >
          <h2 className="text-sm font-medium text-muted-foreground mb-3 uppercase tracking-wider">
            Quick Actions
          </h2>
          <div className="grid grid-cols-2 gap-3">
            {quickActions.map((action, index) => (
              <motion.button
                key={action.label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                onClick={() => action.href.startsWith('#') ? document.getElementById('helplines')?.scrollIntoView({ behavior: 'smooth' }) : navigate(action.href)}
                className="flex items-center gap-3 p-4 bg-card rounded-xl border border-border hover:border-primary/30 hover:shadow-card transition-all"
              >
                <action.icon className="h-5 w-5 text-primary" />
                <span className="text-sm font-medium text-foreground">{action.label}</span>
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Emergency Helplines */}
        <motion.div
          id="helplines"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="bg-card rounded-2xl shadow-card p-5"
        >
          <h2 className="text-sm font-medium text-muted-foreground mb-4 uppercase tracking-wider flex items-center gap-2">
            <Phone className="h-4 w-4" />
            {t('emergency')}
          </h2>
          <div className="grid grid-cols-2 gap-3">
            {emergencyHelplines.map((helpline) => (
              <a
                key={helpline.name}
                href={`tel:${helpline.number}`}
                className="flex items-center gap-3 p-3 bg-muted/50 rounded-xl hover:bg-destructive/10 transition-colors"
              >
                <span className="text-xl">{helpline.icon}</span>
                <div>
                  <p className="text-sm font-medium text-foreground">{helpline.name}</p>
                  <p className="text-lg font-bold text-destructive">{helpline.number}</p>
                </div>
              </a>
            ))}
          </div>
        </motion.div>

        {/* Powered by */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-xs text-center text-muted-foreground mt-8 flex items-center justify-center gap-2"
        >
          <Scale className="h-3 w-3" />
          Powered by AI | For informational purposes only
        </motion.p>
      </main>
    </div>
  );
};

export default Dashboard;