import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/context/AuthContext';
import { Header } from '@/components/Header';
import { documentTemplates, DocumentTemplate } from '@/data/legalData';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  FileText, Download, Printer, ChevronLeft, FileCheck, AlertTriangle, X, Sparkles, Loader2, Save, Languages
} from 'lucide-react';
import { toast } from 'sonner';

const DocumentGenerator = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { t, language } = useLanguage();
  const { user, isLoading: authLoading } = useAuth();

  const [selectedTemplate, setSelectedTemplate] = useState<DocumentTemplate | null>(null);
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [generatedDocument, setGeneratedDocument] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isTranslating, setIsTranslating] = useState(false);

  // Group templates by category
  const categories = [...new Set(documentTemplates.map(t => t.category))];

  useEffect(() => {
    if (!authLoading && !user) {
      navigate('/');
    }

    // Check for state from Wizard
    const state = window.history.state?.usr;
    if (state?.incident && !formData.incidentDetails) {
      setFormData(prev => ({
        ...prev,
        incidentDetails: state.incident,
        facts: state.incident,
        grievance: state.incident,
        statements: state.incident
      }));
    }

    // Check URL params for pre-selected template
    const templateId = searchParams.get('template');
    if (templateId) {
      const template = documentTemplates.find(t => t.id === templateId);
      if (template) {
        setSelectedTemplate(template);
      }
    }
  }, [user, authLoading, navigate, searchParams]);

  const handleSelectTemplate = (template: DocumentTemplate) => {
    setSelectedTemplate(template);
    setFormData({});
    setGeneratedDocument(null);
  };

  const handleInputChange = (fieldId: string, value: string) => {
    setFormData(prev => ({ ...prev, [fieldId]: value }));
  };

  const generateDocument = async (useAI = false) => {
    if (!selectedTemplate) return;

    // Check required fields (unless using AI)
    if (!useAI) {
      const missingFields = selectedTemplate.fields
        .filter(f => f.required && !formData[f.id])
        .map(f => f.label);

      if (missingFields.length > 0) {
        toast.error(`Please fill: ${missingFields.join(', ')}`);
        return;
      }
    }

    setIsGenerating(true);

    if (useAI) {
      try {
        const API_BASE = 'http://localhost:5000/api';
        const incidentText = formData.incidentDetails || formData.facts || formData.grievance || "";

        const response = await fetch(`${API_BASE}/ai/generate-document`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            incidentDescription: incidentText,
            documentType: selectedTemplate.name,
            language: language
          })
        });

        if (!response.ok) throw new Error('Failed to generate document');

        const data = await response.json();
        setGeneratedDocument(data.document);
      } catch (error) {
        console.error('AI Doc Error:', error);
        toast.error('AI generation failed. Using template instead.');
        const doc = generateDocumentContent(selectedTemplate, formData);
        setGeneratedDocument(doc);
      }
    } else {
      await new Promise(resolve => setTimeout(resolve, 1500));
      const doc = generateDocumentContent(selectedTemplate, formData);
      setGeneratedDocument(doc);
    }

    setIsGenerating(false);
  };

  const handleSave = async () => {
    if (!generatedDocument || !selectedTemplate) return;

    setIsSaving(true);
    try {
      const API_BASE = 'http://localhost:5000/api';
      const response = await fetch(`${API_BASE}/documents/save`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({
          title: selectedTemplate.name,
          content: generatedDocument
        })
      });

      if (!response.ok) throw new Error('Failed to save document');

      toast.success('Document saved to your profile!');
    } catch (error) {
      console.error('Save error:', error);
      toast.error('Failed to save document.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleTranslate = async (targetLang: string) => {
    if (!generatedDocument) return;

    setIsTranslating(true);
    try {
      const API_BASE = 'http://localhost:5000/api';
      const response = await fetch(`${API_BASE}/ai/translate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({
          content: generatedDocument,
          targetLanguage: targetLang
        })
      });

      if (!response.ok) throw new Error('Translation failed');

      const data = await response.json();
      setGeneratedDocument(data.translatedContent);
      toast.success(`Document translated to ${targetLang === 'hi' ? 'Hindi' : 'English'}!`);
    } catch (error) {
      console.error('Translation error:', error);
      toast.error('Failed to translate document.');
    } finally {
      setIsTranslating(false);
    }
  };

  const generateDocumentContent = (template: DocumentTemplate, data: Record<string, string>): string => {
    const date = new Date().toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });

    switch (template.id) {
      case 'fir-draft':
        return `
FIRST INFORMATION REPORT (FIR) DRAFT
═══════════════════════════════════════════════════════════

Date: ${date}

To,
The Station House Officer
[Police Station Name]
[District, State]

Subject: Request to register FIR

Respected Sir/Madam,

I, ${data.complainantName || '[Complainant Name]'}, resident of:
${data.complainantAddress || '[Address]'}

wish to report the following incident:

DATE OF INCIDENT: ${data.incidentDate || '[Date]'}
PLACE OF INCIDENT: ${data.incidentPlace || '[Place]'}

DETAILS OF INCIDENT:
${data.incidentDetails || '[Detailed description of incident]'}

${data.accusedName ? `ACCUSED PERSON(S): ${data.accusedName}` : ''}

${data.witnesses ? `WITNESSES:\n${data.witnesses}` : ''}

I request you to kindly register an FIR and take appropriate action as per law.

I am ready to provide any further information and assistance required for the investigation.

Thanking you,

Signature: _________________

Name: ${data.complainantName || '[Complainant Name]'}
Date: ${date}

═══════════════════════════════════════════════════════════
⚠️ AI-GENERATED DRAFT - VERIFY WITH A LAWYER BEFORE SUBMISSION
        `.trim();

      case 'legal-notice':
        return `
LEGAL NOTICE
═══════════════════════════════════════════════════════════

THROUGH ADVOCATE: [Advocate Name]
Date: ${date}

FROM:
${data.senderName || '[Sender Name]'}
${data.senderAddress || '[Sender Address]'}

TO:
${data.recipientName || '[Recipient Name]'}
${data.recipientAddress || '[Recipient Address]'}

═══════════════════════════════════════════════════════════

SUBJECT: ${data.subject || '[Subject of Notice]'}

Dear Sir/Madam,

Under instructions from my client, I hereby serve upon you the following legal notice:

STATEMENT OF FACTS:
${data.facts || '[Statement of facts]'}

LEGAL POSITION:
The above facts constitute a violation of the rights of my client under applicable laws.

DEMAND:
${data.demand || '[Legal demand]'}

You are hereby called upon to comply with the above demand within ${data.timeline || '15'} days 
from receipt of this notice, failing which my client shall be constrained to initiate 
appropriate legal proceedings against you, civil and/or criminal, at your risk and cost.

Please treat this notice as final.

Yours faithfully,

[Advocate Name & Signature]
Advocate for ${data.senderName || '[Client Name]'}

═══════════════════════════════════════════════════════════
⚠️ AI-GENERATED DRAFT - VERIFY WITH A LAWYER BEFORE USE
        `.trim();

      case 'rental-agreement':
        return `
RENTAL/LEASE AGREEMENT
═══════════════════════════════════════════════════════════

This Rental Agreement is executed on ${date} at [Place]

BETWEEN:

LANDLORD:
${data.landlordName || '[Landlord Name]'}
${data.landlordAddress || '[Landlord Address]'}
(Hereinafter referred to as "LESSOR")

AND

TENANT:
${data.tenantName || '[Tenant Name]'}
${data.tenantAddress || '[Tenant Address]'}
(Hereinafter referred to as "LESSEE")

═══════════════════════════════════════════════════════════

PROPERTY DETAILS:
${data.propertyAddress || '[Property Address]'}

TERMS AND CONDITIONS:

1. RENT: The monthly rent is Rs. ${data.rentAmount || '[Amount]'}/- 
   (Rupees ${data.rentAmount ? numberToWords(parseInt(data.rentAmount)) : '[Amount in words]'} only)
   payable on or before the 5th of every month.

2. SECURITY DEPOSIT: Rs. ${data.securityDeposit || '[Amount]'}/-
   refundable at the end of tenancy after deducting any damages.

3. DURATION: ${data.duration || '11'} months starting from ${data.startDate || '[Start Date]'}

4. The tenant shall use the premises for residential purposes only.

5. The tenant shall not sublet or part with possession of the premises.

6. The tenant shall pay electricity, water, and maintenance charges separately.

7. Either party may terminate this agreement with one month's prior written notice.

8. The tenant shall maintain the premises in good condition.

IN WITNESS WHEREOF, both parties have signed this agreement on the date mentioned above.

LANDLORD:                           TENANT:

___________________                 ___________________
${data.landlordName || '[Name]'}    ${data.tenantName || '[Name]'}

WITNESSES:
1. ___________________
2. ___________________

═══════════════════════════════════════════════════════════
⚠️ AI-GENERATED DRAFT - GET REGISTERED AT SUB-REGISTRAR OFFICE
        `.trim();

      case 'consumer-complaint':
        return `
CONSUMER COMPLAINT
═══════════════════════════════════════════════════════════

BEFORE THE DISTRICT CONSUMER DISPUTES REDRESSAL FORUM
[District Name]

COMPLAINT CASE NO. _____ OF 2024

COMPLAINANT:
${data.complainantName || '[Complainant Name]'}
${data.complainantAddress || '[Address]'}

VS

RESPONDENT:
${data.respondentName || '[Seller/Company Name]'}
${data.respondentAddress || '[Address]'}

═══════════════════════════════════════════════════════════

COMPLAINT UNDER CONSUMER PROTECTION ACT, 2019

The complainant most respectfully submits:

1. PRODUCT/SERVICE DETAILS:
   ${data.productService || '[Product/Service Details]'}

2. DATE OF PURCHASE: ${data.purchaseDate || '[Date]'}

3. AMOUNT PAID: Rs. ${data.amount || '[Amount]'}/-

4. GRIEVANCE:
   ${data.grievance || '[Detailed grievance]'}

5. The respondent has failed to address the grievance despite repeated requests.

6. The above acts of the respondent amount to unfair trade practice and 
   deficiency in service under the Consumer Protection Act, 2019.

PRAYER:
${data.relief || '[Relief sought - refund/replacement/compensation]'}

DECLARATION:
The contents of this complaint are true to my knowledge and belief.

VERIFICATION:
I, ${data.complainantName || '[Name]'}, the complainant, verify that the contents 
of paragraphs 1 to 6 are true to my knowledge.

Date: ${date}
Place: [City]

___________________
Complainant Signature

═══════════════════════════════════════════════════════════
⚠️ AI-GENERATED DRAFT - FILE AT edaakhil.nic.in
        `.trim();

      case 'affidavit':
        return `
AFFIDAVIT
═══════════════════════════════════════════════════════════

I, ${data.deponentName || '[Deponent Name]'}, 
S/o, D/o, W/o ${data.fatherName || '[Father/Husband Name]'},
Aged ${data.age || '[Age]'} years,
Residing at: ${data.address || '[Address]'}

do hereby solemnly affirm and state on oath as under:

PURPOSE: ${data.purpose || '[Purpose of Affidavit]'}

═══════════════════════════════════════════════════════════

STATEMENTS:

${(data.statements || '').split('\n').map((s, i) => `${i + 1}. That ${s}`).join('\n\n')}

I state that the above statements are true and correct to the best of my knowledge 
and belief. Nothing material has been concealed therefrom.

DEPONENT

Solemnly affirmed at [Place] on ${date}

Before me,

___________________
NOTARY PUBLIC / OATH COMMISSIONER

═══════════════════════════════════════════════════════════
⚠️ GET NOTARIZED BY A NOTARY PUBLIC
        `.trim();

      default:
        return 'Document template not found.';
    }
  };

  const numberToWords = (num: number): string => {
    const ones = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine'];
    const tens = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];
    const teens = ['Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];

    if (num === 0) return 'Zero';
    if (num < 10) return ones[num];
    if (num < 20) return teens[num - 10];
    if (num < 100) return tens[Math.floor(num / 10)] + (num % 10 ? ' ' + ones[num % 10] : '');
    if (num < 1000) return ones[Math.floor(num / 100)] + ' Hundred' + (num % 100 ? ' ' + numberToWords(num % 100) : '');
    if (num < 100000) return numberToWords(Math.floor(num / 1000)) + ' Thousand' + (num % 1000 ? ' ' + numberToWords(num % 1000) : '');
    if (num < 10000000) return numberToWords(Math.floor(num / 100000)) + ' Lakh' + (num % 100000 ? ' ' + numberToWords(num % 100000) : '');
    return numberToWords(Math.floor(num / 10000000)) + ' Crore' + (num % 10000000 ? ' ' + numberToWords(num % 10000000) : '');
  };

  const handleDownload = () => {
    if (!generatedDocument) return;

    const blob = new Blob([generatedDocument], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${selectedTemplate?.id || 'document'}_${Date.now()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success('Document downloaded!');
  };

  const handlePrint = () => {
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(`<pre style="font-family: monospace; white-space: pre-wrap; padding: 20px;">${generatedDocument}</pre>`);
      printWindow.document.close();
      printWindow.print();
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
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-6"
        >
          <h1 className="text-xl font-heading font-bold text-foreground flex items-center justify-center gap-2">
            <FileText className="h-5 w-5 text-saffron" />
            {t('documentGenerator')}
          </h1>
        </motion.div>

        <AnimatePresence mode="wait">
          {!selectedTemplate ? (
            // Template Selection
            <motion.div
              key="templates"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <Tabs defaultValue={categories[0]} className="space-y-4">
                <TabsList className="w-full flex-wrap h-auto gap-1 bg-muted/50 p-1">
                  {categories.map((cat) => (
                    <TabsTrigger key={cat} value={cat} className="flex-1 text-xs">
                      {cat}
                    </TabsTrigger>
                  ))}
                </TabsList>

                {categories.map((cat) => (
                  <TabsContent key={cat} value={cat} className="space-y-3">
                    {documentTemplates
                      .filter(t => t.category === cat)
                      .map((template, index) => (
                        <motion.div
                          key={template.id}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.1 }}
                        >
                          <Card
                            className="cursor-pointer hover:shadow-card hover:border-primary/30 transition-all"
                            onClick={() => handleSelectTemplate(template)}
                          >
                            <CardContent className="p-4">
                              <div className="flex items-start gap-3">
                                <div className="p-2 rounded-lg bg-saffron/10">
                                  <FileText className="h-5 w-5 text-saffron" />
                                </div>
                                <div className="flex-1">
                                  <h3 className="font-medium text-foreground">
                                    {language === 'hi' ? template.nameHi : template.name}
                                  </h3>
                                  <p className="text-sm text-muted-foreground mt-1">
                                    {template.description}
                                  </p>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        </motion.div>
                      ))}
                  </TabsContent>
                ))}
              </Tabs>
            </motion.div>
          ) : !generatedDocument ? (
            // Form Fill
            <motion.div
              key="form"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-4"
            >
              <Card className="shadow-card">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <FileText className="h-5 w-5 text-saffron" />
                      {language === 'hi' ? selectedTemplate.nameHi : selectedTemplate.name}
                    </CardTitle>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setSelectedTemplate(null)}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {selectedTemplate.fields.map((field) => (
                    <div key={field.id} className="space-y-2">
                      <Label htmlFor={field.id} className="text-sm font-medium">
                        {field.label}
                        {field.required && <span className="text-destructive ml-1">*</span>}
                      </Label>
                      {field.type === 'textarea' ? (
                        <Textarea
                          id={field.id}
                          placeholder={field.placeholder}
                          value={formData[field.id] || ''}
                          onChange={(e) => handleInputChange(field.id, e.target.value)}
                          rows={3}
                        />
                      ) : (
                        <Input
                          id={field.id}
                          type={field.type}
                          placeholder={field.placeholder}
                          value={formData[field.id] || ''}
                          onChange={(e) => handleInputChange(field.id, e.target.value)}
                        />
                      )}
                    </div>
                  ))}
                </CardContent>
              </Card>

              <div className="flex flex-col gap-3">
                <Button
                  onClick={() => generateDocument(true)}
                  disabled={isGenerating || (!formData.incidentDetails && !formData.facts && !formData.grievance)}
                  className="w-full h-12 gradient-primary font-semibold"
                >
                  {isGenerating ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  ) : (
                    <Sparkles className="mr-2 h-4 w-4" />
                  )}
                  Generate with AI Assistant
                </Button>

                <div className="flex gap-3">
                  <Button
                    variant="outline"
                    onClick={() => setSelectedTemplate(null)}
                    className="flex-1"
                  >
                    <ChevronLeft className="mr-2 h-4 w-4" />
                    {t('back')}
                  </Button>
                  <Button
                    onClick={() => generateDocument(false)}
                    disabled={isGenerating}
                    className="flex-1 gradient-saffron"
                  >
                    <FileCheck className="mr-2 h-4 w-4" />
                    Use Static Template
                  </Button>
                </div>
              </div>
            </motion.div>
          ) : (
            // Generated Document
            <motion.div
              key="document"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-4"
            >
              <Card className="shadow-card overflow-hidden">
                <div className="gradient-primary p-4 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-primary-foreground">
                    <FileCheck className="h-5 w-5" />
                    <span className="font-medium">Document Generated!</span>
                  </div>
                  <Badge className="bg-indian-green text-white">Ready</Badge>
                </div>
                <CardContent className="p-4">
                  <pre className="bg-muted/50 rounded-xl p-4 text-xs overflow-auto max-h-[400px] whitespace-pre-wrap font-mono">
                    {generatedDocument}
                  </pre>
                </CardContent>
              </Card>

              {/* Warning */}
              <div className="bg-saffron/10 border border-saffron/30 rounded-xl p-4">
                <div className="flex items-start gap-2">
                  <AlertTriangle className="h-4 w-4 text-saffron mt-0.5 flex-shrink-0" />
                  <p className="text-xs text-muted-foreground">
                    <strong className="text-foreground">Important:</strong> This is an AI-generated draft.
                    Please review carefully and consult a lawyer before using for official purposes.
                  </p>
                </div>
              </div>

              {/* Actions */}
              <div className="grid grid-cols-2 gap-3">
                <Button
                  variant="outline"
                  onClick={handleDownload}
                >
                  <Download className="mr-2 h-4 w-4" />
                  {t('download')}
                </Button>
                <Button
                  variant="outline"
                  onClick={handlePrint}
                >
                  <Printer className="mr-2 h-4 w-4" />
                  {t('print')}
                </Button>
                <Button
                  variant="outline"
                  onClick={handleSave}
                  disabled={isSaving}
                  className="border-primary/30 text-primary hover:bg-primary/5"
                >
                  {isSaving ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  ) : (
                    <Save className="mr-2 h-4 w-4" />
                  )}
                  Save to Profile
                </Button>
                <Button
                  variant="outline"
                  onClick={() => handleTranslate(language === 'hi' ? 'en' : 'hi')}
                  disabled={isTranslating}
                  className="border-saffron/30 text-saffron hover:bg-saffron/5"
                >
                  {isTranslating ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  ) : (
                    <Languages className="mr-2 h-4 w-4" />
                  )}
                  {language === 'hi' ? 'Translate to English' : 'हिंदी में अनुवाद करें'}
                </Button>
              </div>

              <Button
                variant="ghost"
                onClick={() => {
                  setGeneratedDocument(null);
                  setFormData({});
                  setSelectedTemplate(null);
                }}
                className="w-full"
              >
                Create Another Document
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
};

export default DocumentGenerator;