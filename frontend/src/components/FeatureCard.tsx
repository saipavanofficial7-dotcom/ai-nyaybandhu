import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  onClick: () => void;
  variant?: 'primary' | 'saffron' | 'green';
  delay?: number;
}

const variantStyles = {
  primary: 'hover:border-primary/30 group-hover:bg-primary group-hover:text-primary-foreground',
  saffron: 'hover:border-saffron/30 group-hover:bg-saffron group-hover:text-saffron-foreground',
  green: 'hover:border-indian-green/30 group-hover:bg-indian-green group-hover:text-indian-green-foreground',
};

const iconBgStyles = {
  primary: 'bg-primary/10 text-primary',
  saffron: 'bg-saffron/10 text-saffron',
  green: 'bg-indian-green/10 text-indian-green',
};

export const FeatureCard = ({
  icon: Icon,
  title,
  description,
  onClick,
  variant = 'primary',
  delay = 0,
}: FeatureCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      <Card
        className={cn(
          'group cursor-pointer transition-all duration-300 border-2 border-transparent shadow-card hover:shadow-lg',
          variantStyles[variant]
        )}
        onClick={onClick}
      >
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <div
              className={cn(
                'p-3 rounded-xl transition-colors duration-300',
                iconBgStyles[variant]
              )}
            >
              <Icon className="h-7 w-7" />
            </div>
            <div className="flex-1">
              <h3 className="font-heading font-semibold text-lg mb-1">{title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{description}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};