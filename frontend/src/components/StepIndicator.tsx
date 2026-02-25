import { cn } from '@/lib/utils';
import { Check } from 'lucide-react';
import { motion } from 'framer-motion';

interface Step {
  id: number;
  title: string;
}

interface StepIndicatorProps {
  steps: Step[];
  currentStep: number;
  completedSteps: number[];
}

export const StepIndicator = ({ steps, currentStep, completedSteps }: StepIndicatorProps) => {
  return (
    <div className="flex items-center justify-center gap-2 py-4">
      {steps.map((step, index) => {
        const isCompleted = completedSteps.includes(step.id);
        const isCurrent = step.id === currentStep;
        
        return (
          <div key={step.id} className="flex items-center">
            <motion.div
              initial={false}
              animate={{
                scale: isCurrent ? 1.1 : 1,
                backgroundColor: isCompleted
                  ? 'hsl(var(--indian-green))'
                  : isCurrent
                  ? 'hsl(var(--primary))'
                  : 'hsl(var(--muted))',
              }}
              className={cn(
                'w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors',
                isCompleted || isCurrent ? 'text-white' : 'text-muted-foreground'
              )}
            >
              {isCompleted ? <Check className="h-4 w-4" /> : step.id}
            </motion.div>
            
            {index < steps.length - 1 && (
              <div
                className={cn(
                  'w-8 h-1 mx-1 rounded-full transition-colors',
                  isCompleted ? 'bg-indian-green' : 'bg-muted'
                )}
              />
            )}
          </div>
        );
      })}
    </div>
  );
};