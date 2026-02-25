import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useLanguage, languages } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Scale, ChevronRight } from 'lucide-react';

const LanguageSelection = () => {
  const navigate = useNavigate();
  const { language, setLanguage, t } = useLanguage();
  
  const handleContinue = () => {
    navigate('/verify');
  };
  
  return (
    <div className="min-h-screen gradient-hero flex flex-col">
      {/* Tricolor stripe */}
      <div className="tricolor-stripe" />
      
      <div className="flex-1 flex flex-col items-center justify-center px-4 py-8">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <div className="w-20 h-20 mx-auto mb-4 rounded-2xl bg-saffron flex items-center justify-center shadow-glow">
            <Scale className="h-10 w-10 text-saffron-foreground" />
          </div>
          <h1 className="text-3xl md:text-4xl font-heading font-bold text-primary-foreground mb-2">
            न्यायमित्र
          </h1>
          <p className="text-xl text-primary-foreground/80 font-heading">
            NyayMitra
          </p>
          <p className="text-sm text-primary-foreground/60 mt-1">
            Your AI Legal Assistant | आपका AI कानूनी सहायक
          </p>
        </motion.div>
        
        {/* Language Selection */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="w-full max-w-md"
        >
          <div className="bg-card/95 backdrop-blur-md rounded-2xl shadow-xl p-6">
            <h2 className="text-lg font-heading font-semibold text-center mb-4 text-foreground">
              {t('selectLanguage')}
            </h2>
            
            <div className="grid grid-cols-2 gap-3 mb-6">
              {languages.slice(0, 6).map((lang, index) => (
                <motion.button
                  key={lang.code}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3 + index * 0.05 }}
                  onClick={() => setLanguage(lang.code)}
                  className={`p-4 rounded-xl border-2 transition-all duration-200 text-left ${
                    language === lang.code
                      ? 'border-primary bg-primary/10 shadow-card'
                      : 'border-border hover:border-primary/50 hover:bg-muted/50'
                  }`}
                >
                  <span className="block text-lg font-medium text-foreground">
                    {lang.nativeName}
                  </span>
                  <span className="block text-sm text-muted-foreground">
                    {lang.name}
                  </span>
                </motion.button>
              ))}
            </div>
            
            {/* More languages toggle */}
            <details className="mb-6">
              <summary className="text-sm text-muted-foreground cursor-pointer hover:text-foreground text-center">
                + More Languages / अधिक भाषाएं
              </summary>
              <div className="grid grid-cols-2 gap-3 mt-3">
                {languages.slice(6).map((lang, index) => (
                  <motion.button
                    key={lang.code}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: index * 0.05 }}
                    onClick={() => setLanguage(lang.code)}
                    className={`p-3 rounded-xl border-2 transition-all duration-200 text-left ${
                      language === lang.code
                        ? 'border-primary bg-primary/10'
                        : 'border-border hover:border-primary/50'
                    }`}
                  >
                    <span className="block text-base font-medium text-foreground">
                      {lang.nativeName}
                    </span>
                    <span className="block text-xs text-muted-foreground">
                      {lang.name}
                    </span>
                  </motion.button>
                ))}
              </div>
            </details>
            
            <Button
              onClick={handleContinue}
              className="w-full h-12 text-lg font-semibold gradient-saffron hover:opacity-90 transition-opacity"
            >
              {t('continue')}
              <ChevronRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </motion.div>
        
        {/* Footer */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-xs text-primary-foreground/50 mt-8 text-center"
        >
          A Digital India Initiative | भारत सरकार
        </motion.p>
      </div>
    </div>
  );
};

export default LanguageSelection;