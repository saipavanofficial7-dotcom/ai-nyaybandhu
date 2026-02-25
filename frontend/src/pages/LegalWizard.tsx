import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/context/AuthContext';
import { Header } from '@/components/Header';
import { StepIndicator } from '@/components/StepIndicator';
import { incidentTypes, legalGuides, LegalGuide } from '@/data/legalData';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { FileUpload } from '@/components/FileUpload';
import { VoiceRecorder } from '@/components/VoiceRecorder';
import { toast } from 'sonner';
import {
  Loader2, ChevronRight, ChevronLeft, Scale, FileText, Clock, Building2,
  CheckCircle, AlertTriangle, Gavel, ArrowRight, Sparkles
} from 'lucide-react';

type Step = 1 | 2 | 3;

const LegalWizard = () => {
  const navigate = useNavigate();
  const { t, language } = useLanguage();
  const { user, isLoading: authLoading } = useAuth();

  const [step, setStep] = useState<Step>(1);
  const [incident, setIncident] = useState('');
  const [incidentType, setIncidentType] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isExtracting, setIsExtracting] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [guide, setGuide] = useState<LegalGuide | null>(null);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);

  useEffect(() => {
    if (!authLoading && !user) {
      navigate('/');
    }
  }, [user, authLoading, navigate]);

  const steps = [
    { id: 1, title: t('describeIncident') },
    { id: 2, title: t('selectIncidentType') },
    { id: 3, title: 'Legal Guide' },
  ];

  const handleNext = () => {
    if (step === 1 && incident.length > 10) {
      setCompletedSteps([...completedSteps, 1]);
      setStep(2);
    } else if (step === 2 && incidentType) {
      setCompletedSteps([...completedSteps, 2]);
      generateGuide();
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep((step - 1) as Step);
    }
  };

  const handleExtractFromFiles = async () => {
    if (uploadedFiles.length === 0) {
      toast.error('Please upload at least one file first.');
      return;
    }

    setIsExtracting(true);
    const formData = new FormData();
    uploadedFiles.forEach(file => {
      formData.append('documents', file);
    });
    formData.append('userTypedText', incident);

    try {
      // In a real app, this would be an environment variable
      const API_BASE = 'http://localhost:5000/api';
      const response = await fetch(`${API_BASE}/documents/extract`, {
        method: 'POST',
        body: formData,
        // Authentication headers would go here in a real app
        // headers: { 'Authorization': `Bearer ${token}` }
      });

      if (!response.ok) {
        throw new Error('Failed to extract information');
      }

      const data = await response.json();

      // Update incident with generated description
      setIncident(data.description);
      toast.success('Incident description generated from files!');
    } catch (error) {
      console.error('Extraction error:', error);
      toast.error('Failed to extract information from files.');
    } finally {
      setIsExtracting(false);
    }
  };

  const generateGuide = async () => {
    setIsGenerating(true);
    setStep(3);

    try {
      // In a real app, this would be an environment variable
      const API_BASE = 'http://localhost:5000/api';

      const response = await fetch(`${API_BASE}/ai/generate-guide`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          incidentDescription: incident,
          language: language
        })
      });

      if (!response.ok) {
        throw new Error('Failed to generate guide');
      }

      const data = await response.json();
      setGuide(data);
      setCompletedSteps([...completedSteps, 3]);
    } catch (error) {
      console.error('Guide generation error:', error);
      toast.error('Failed to generate legal guide. Using fallback.');

      // Fallback to static guide
      const selectedGuide = legalGuides[incidentType] || legalGuides.other;
      setGuide(selectedGuide);
      setCompletedSteps([...completedSteps, 3]);
    } finally {
      setIsGenerating(false);
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'emergency': return 'bg-destructive text-destructive-foreground';
      case 'high': return 'bg-saffron text-saffron-foreground';
      case 'medium': return 'bg-gold text-gold-foreground';
      default: return 'bg-indian-green text-indian-green-foreground';
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="chakra-spinner" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header showBack showHome showLogout />

      <main className="container mx-auto px-4 py-6 max-w-2xl">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-4"
        >
          <h1 className="text-xl font-heading font-bold text-foreground flex items-center justify-center gap-2">
            <Scale className="h-5 w-5 text-primary" />
            {t('legalGuidance')}
          </h1>
        </motion.div>

        {/* Step Indicator */}
        <StepIndicator
          steps={steps}
          currentStep={step}
          completedSteps={completedSteps}
        />

        <AnimatePresence mode="wait">
          {/* Step 1: Describe Incident */}
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-4"
            >
              <Card className="shadow-card">
                <CardHeader className="pb-3 px-6 pt-6">
                  <CardTitle className="text-lg flex items-center justify-between">
                    {t('describeIncident')}
                    {uploadedFiles.length > 0 && (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={handleExtractFromFiles}
                        disabled={isExtracting}
                        className="text-xs h-8 gap-1.5 border-primary/30 hover:border-primary text-primary"
                      >
                        {isExtracting ? (
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        ) : (
                          <Sparkles className="h-3.5 w-3.5" />
                        )}
                        Generate from Files
                      </Button>
                    )}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 px-6 pb-6 pt-0">
                  <div className="flex justify-between items-center mb-2">
                    <p className="text-sm font-medium text-muted-foreground">{t('incidentDescription')}</p>
                    <VoiceRecorder onTranscription={(text) => setIncident(prev => prev ? `${prev}\n${text}` : text)} />
                  </div>
                  <div className="relative">
                    <Textarea
                      placeholder={t('incidentPlaceholder')}
                      value={incident}
                      onChange={(e) => setIncident(e.target.value)}
                      rows={6}
                      maxLength={2000}
                      className="resize-none text-base border-primary/20 focus-visible:ring-primary/30"
                    />
                    {isExtracting && (
                      <div className="absolute inset-0 bg-background/50 flex items-center justify-center rounded-md">
                        <div className="flex flex-col items-center gap-2">
                          <Loader2 className="h-8 w-8 text-primary animate-spin" />
                          <p className="text-sm font-medium">Analyzing files...</p>
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="flex justify-between items-center mr-1">
                    <p className="text-[10px] text-muted-foreground uppercase tracking-wider font-semibold">
                      Max 2000 characters
                    </p>
                    <p className={`text-xs font-medium ${incident.length > 1800 ? 'text-destructive' : 'text-muted-foreground'}`}>
                      {incident.length}/2000
                    </p>
                  </div>

                  <div className="pt-2 border-t border-border/50">
                    <p className="text-xs font-semibold mb-3 text-muted-foreground uppercase tracking-wider">
                      Upload Supporting Documents
                    </p>
                    <FileUpload
                      onFilesChange={setUploadedFiles}
                      maxFiles={5}
                    />
                  </div>

                  {/* Example prompts */}
                  <div className="space-y-2 pt-2">
                    <p className="text-xs font-medium text-muted-foreground">Quick Examples:</p>
                    <div className="flex flex-wrap gap-2">
                      {[
                        'My landlord is threatening to evict me...',
                        'Police came to my house and...',
                        'I bought a defective product...',
                      ].map((example) => (
                        <button
                          key={example}
                          onClick={() => setIncident(example)}
                          className="text-[10px] uppercase font-bold text-primary/70 bg-primary/5 hover:bg-primary/10 border border-primary/10 px-3 py-1.5 rounded-full transition-all"
                        >
                          {example.slice(0, 30)}...
                        </button>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Button
                onClick={handleNext}
                disabled={incident.length < 10 || isExtracting}
                className="w-full h-12 text-lg font-semibold gradient-primary"
              >
                {t('continue')}
                <ChevronRight className="ml-2 h-5 w-5" />
              </Button>
            </motion.div>
          )}

          {/* Step 2: Select Incident Type */}
          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-4"
            >
              <Card className="shadow-card">
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg">{t('selectIncidentType')}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-3">
                    {incidentTypes.map((type) => (
                      <button
                        key={type.id}
                        onClick={() => setIncidentType(type.id)}
                        className={`p-4 rounded-xl border-2 transition-all text-left ${incidentType === type.id
                          ? 'border-primary bg-primary/10 shadow-card'
                          : 'border-border hover:border-primary/50'
                          }`}
                      >
                        <span className="text-2xl block mb-2">{type.icon}</span>
                        <span className="font-medium text-sm block text-foreground">
                          {language === 'hi' ? type.nameHi : type.name}
                        </span>
                      </button>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <div className="flex gap-3">
                <Button
                  variant="outline"
                  onClick={handleBack}
                  className="flex-1 h-12"
                >
                  <ChevronLeft className="mr-2 h-5 w-5" />
                  {t('back')}
                </Button>
                <Button
                  onClick={handleNext}
                  disabled={!incidentType}
                  className="flex-1 h-12 gradient-saffron font-semibold"
                >
                  {t('generateGuide')}
                  <ChevronRight className="ml-2 h-5 w-5" />
                </Button>
              </div>
            </motion.div>
          )}

          {/* Step 3: Legal Guide */}
          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-4"
            >
              {isGenerating ? (
                <div className="flex flex-col items-center justify-center py-16">
                  <div className="chakra-spinner mb-4" />
                  <p className="text-muted-foreground animate-pulse">
                    Analyzing your case...
                  </p>
                </div>
              ) : guide && (
                <>
                  {/* Classification Card */}
                  <Card className="shadow-card overflow-hidden">
                    <div className="gradient-primary p-4">
                      <div className="flex items-center justify-between">
                        <div className="text-primary-foreground">
                          <p className="text-xs opacity-80">Case Classification</p>
                          <p className="text-xl font-heading font-bold">{guide.classification.type}</p>
                        </div>
                        <Badge className={getSeverityColor(guide.classification.severity)}>
                          {guide.classification.severity.toUpperCase()}
                        </Badge>
                      </div>
                    </div>
                    <CardContent className="p-4">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Building2 className="h-4 w-4" />
                        {guide.classification.jurisdiction}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Applicable Laws */}
                  <Card className="shadow-card">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-base flex items-center gap-2">
                        <Gavel className="h-4 w-4 text-primary" />
                        {t('relevantLaws')}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      {guide.laws.map((law, index) => (
                        <div key={index} className="bg-muted/50 rounded-xl p-3">
                          <div className="flex items-center gap-2 mb-1">
                            <Badge variant="outline" className="font-mono text-xs">
                              {law.section}
                            </Badge>
                            <span className="font-medium text-sm">{law.name}</span>
                          </div>
                          <p className="text-xs text-muted-foreground">{law.description}</p>
                        </div>
                      ))}
                    </CardContent>
                  </Card>

                  {/* Required Documents */}
                  <Card className="shadow-card">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-base flex items-center gap-2">
                        <FileText className="h-4 w-4 text-saffron" />
                        {t('requiredDocuments')}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2">
                        {guide.documents.map((doc, index) => (
                          <li key={index} className="flex items-start gap-2 text-sm">
                            <CheckCircle className="h-4 w-4 text-indian-green mt-0.5 flex-shrink-0" />
                            {doc}
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>

                  {/* Authority & Timeline */}
                  <div className="grid grid-cols-2 gap-3">
                    <Card className="shadow-card">
                      <CardContent className="p-4">
                        <div className="flex items-center gap-2 mb-2">
                          <Building2 className="h-4 w-4 text-primary" />
                          <span className="text-xs font-medium text-muted-foreground">{t('authority')}</span>
                        </div>
                        <p className="text-sm font-medium">{guide.authority}</p>
                      </CardContent>
                    </Card>
                    <Card className="shadow-card">
                      <CardContent className="p-4">
                        <div className="flex items-center gap-2 mb-2">
                          <Clock className="h-4 w-4 text-saffron" />
                          <span className="text-xs font-medium text-muted-foreground">{t('timeline')}</span>
                        </div>
                        <p className="text-sm font-medium">{guide.timeline}</p>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Step by Step Guide */}
                  <Card className="shadow-card">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-base flex items-center gap-2">
                        <ArrowRight className="h-4 w-4 text-indian-green" />
                        {t('nextSteps')}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      {guide.steps.map((s, index) => (
                        <div key={index} className="flex gap-3">
                          <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                            <span className="text-sm font-bold text-primary">{s.step}</span>
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center justify-between">
                              <h4 className="font-medium text-sm">{s.title}</h4>
                              <Badge variant="secondary" className="text-xs">
                                {s.timeframe}
                              </Badge>
                            </div>
                            <p className="text-xs text-muted-foreground mt-1">{s.description}</p>
                          </div>
                        </div>
                      ))}
                    </CardContent>
                  </Card>

                  {/* Disclaimer */}
                  <div className="bg-saffron/10 border border-saffron/30 rounded-xl p-4">
                    <div className="flex items-start gap-2">
                      <AlertTriangle className="h-4 w-4 text-saffron mt-0.5 flex-shrink-0" />
                      <p className="text-xs text-muted-foreground">
                        <strong className="text-foreground">Disclaimer:</strong> This is AI-generated guidance for informational purposes.
                        Please consult a qualified lawyer for legal advice specific to your situation.
                      </p>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-3">
                    <Button
                      variant="outline"
                      onClick={() => {
                        setStep(1);
                        setIncident('');
                        setIncidentType('');
                        setGuide(null);
                        setCompletedSteps([]);
                      }}
                      className="flex-1"
                    >
                      New Query
                    </Button>
                    <Button
                      onClick={() => navigate('/document-generator', {
                        state: {
                          incident,
                          generatedGuide: guide,
                          language
                        }
                      })}
                      className="flex-1 gradient-saffron"
                    >
                      Generate Document
                    </Button>
                  </div>
                </>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
};

export default LegalWizard;