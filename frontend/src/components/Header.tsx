import { useLanguage } from '@/contexts/LanguageContext';
import { LanguageSwitcher } from './LanguageSwitcher';
import { Button } from '@/components/ui/button';
import { useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft, Home, LogOut, Scale } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

interface HeaderProps {
  showBack?: boolean;
  showHome?: boolean;
  showLogout?: boolean;
}

export const Header = ({ showBack = false, showHome = false, showLogout = false }: HeaderProps) => {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const isHome = location.pathname === '/dashboard';

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Tricolor stripe */}
      <div className="tricolor-stripe" />

      <div className="bg-card/95 backdrop-blur-md border-b border-border/50 px-4 py-3">
        <div className="container mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            {showBack && !isHome && (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => navigate(-1)}
                className="h-9 w-9"
              >
                <ArrowLeft className="h-5 w-5" />
              </Button>
            )}

            <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/dashboard')}>
              <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center shadow-card">
                <Scale className="h-5 w-5 text-primary-foreground" />
              </div>
              <div className="flex flex-col">
                <h1 className="font-heading font-bold text-lg leading-tight text-foreground">
                  {t('appName')}
                </h1>
                <span className="text-xs text-muted-foreground hidden sm:block">
                  {t('appTagline')}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <LanguageSwitcher />

            {showHome && !isHome && (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => navigate('/dashboard')}
                className="h-9 w-9"
              >
                <Home className="h-5 w-5" />
              </Button>
            )}

            {showLogout && (
              <Button
                variant="ghost"
                size="icon"
                onClick={handleLogout}
                className="h-9 w-9 text-destructive hover:text-destructive"
              >
                <LogOut className="h-5 w-5" />
              </Button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};