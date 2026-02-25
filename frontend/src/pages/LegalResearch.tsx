import { useState, useEffect, useRef } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/context/AuthContext';
import { Header } from '@/components/Header';
import { ChatBubble } from '@/components/ChatBubble';
import { legalQAs, LegalQA } from '@/data/legalData';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Send, Mic, Scale, Sparkles, BookOpen } from 'lucide-react';

interface Message {
  id: string;
  content: string;
  isUser: boolean;
  laws?: string[];
}

const LegalResearch = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { t, language } = useLanguage();
  const { user, isLoading: authLoading } = useAuth();

  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const quickQueries = [
    { label: 'Section 420 IPC', query: 'What is Section 420 IPC?' },
    { label: 'Arrest Rights', query: 'What are my rights during arrest?' },
    { label: 'Consumer Complaint', query: 'How to file a consumer complaint?' },
    { label: 'Bail Process', query: 'What is the process for bail?' },
    { label: 'RTI Application', query: 'How to file RTI application?' },
  ];

  useEffect(() => {
    if (!authLoading && !user) {
      navigate('/');
    }

    // Handle URL query params
    const q = searchParams.get('q');
    if (q === 'rights') {
      handleSend('What are my fundamental rights as an Indian citizen?');
    } else if (q === 'legal-aid') {
      handleSend('How can I get free legal aid in India?');
    }
  }, [user, authLoading, navigate, searchParams]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const findAnswer = (query: string): { answer: string; laws: string[] } => {
    const lowerQuery = query.toLowerCase();

    // Try to match with existing Q&A
    const matchedQA = legalQAs.find(qa =>
      lowerQuery.includes('420') && qa.id === '1' ||
      (lowerQuery.includes('arrest') || lowerQuery.includes('गिरफ्तारी')) && qa.id === '2' ||
      (lowerQuery.includes('consumer') || lowerQuery.includes('उपभोक्ता')) && qa.id === '3' ||
      (lowerQuery.includes('bail') || lowerQuery.includes('जमानत')) && qa.id === '4' ||
      (lowerQuery.includes('rti') || lowerQuery.includes('सूचना')) && qa.id === '5'
    );

    if (matchedQA) {
      return {
        answer: language === 'hi' ? matchedQA.answerHi : matchedQA.answer,
        laws: matchedQA.laws,
      };
    }

    // Default responses for common queries
    if (lowerQuery.includes('rights') || lowerQuery.includes('अधिकार')) {
      return {
        answer: `As an Indian citizen, you have Fundamental Rights guaranteed by the Constitution:

1. **Right to Equality** (Articles 14-18): No discrimination based on religion, race, caste, sex, or place of birth.

2. **Right to Freedom** (Articles 19-22): Freedom of speech, assembly, movement, residence, profession.

3. **Right Against Exploitation** (Articles 23-24): Prohibition of human trafficking and child labor.

4. **Right to Freedom of Religion** (Articles 25-28): Freedom to practice any religion.

5. **Cultural & Educational Rights** (Articles 29-30): Right to preserve culture and establish educational institutions.

6. **Right to Constitutional Remedies** (Article 32): Right to approach Supreme Court for enforcement of rights.`,
        laws: ['Article 14-32 of Constitution', 'Right to Education Act', 'Right to Information Act'],
      };
    }

    if (lowerQuery.includes('legal aid') || lowerQuery.includes('free lawyer') || lowerQuery.includes('कानूनी सहायता')) {
      return {
        answer: `**Free Legal Aid in India:**

You can get free legal services if you are:
- A woman or child
- A member of SC/ST
- A victim of trafficking
- A person with disability
- An industrial worker
- A person in custody
- Having annual income less than ₹3 lakh

**How to Apply:**
1. Visit your nearest District Legal Services Authority (DLSA)
2. Call Legal Aid Helpline: **15100**
3. Apply online at nalsa.gov.in
4. Visit Taluk Legal Services Committee

**What You Get:**
- Free lawyer for court cases
- Free legal advice
- Help in filing cases
- Lok Adalat for quick resolution`,
        laws: ['Legal Services Authorities Act 1987', 'Article 39A of Constitution', 'NALSA Regulations'],
      };
    }

    // Generic response
    return {
      answer: `Thank you for your query about "${query}". 

Based on Indian law, here's what you should know:

1. **Consult a Lawyer**: For specific legal advice, please consult a qualified advocate.

2. **Legal Aid**: If you need free legal help, call **15100** (National Legal Aid Helpline).

3. **Online Resources**: 
   - Indian Kanoon (indiankanoon.org) for case laws
   - Legislative Department (legislative.gov.in) for Acts

4. **Government Portals**:
   - e-Courts (ecourts.gov.in) for case status
   - National Consumer Helpline (1915)

Would you like me to help with something more specific?`,
      laws: ['General Legal Information'],
    };
  };

  const handleSend = async (customMessage?: string) => {
    const messageText = customMessage || input.trim();
    if (!messageText) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      content: messageText,
      isUser: true,
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    // Simulate AI response delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    const { answer, laws } = findAnswer(messageText);

    const aiMessage: Message = {
      id: (Date.now() + 1).toString(),
      content: answer,
      isUser: false,
      laws,
    };

    setIsTyping(false);
    setMessages(prev => [...prev, aiMessage]);
  };

  const handleQuickQuery = (query: string) => {
    handleSend(query);
  };

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="chakra-spinner" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header showBack showHome showLogout />

      <main className="flex-1 flex flex-col container mx-auto max-w-2xl">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center py-4 px-4"
        >
          <h1 className="text-xl font-heading font-bold text-foreground flex items-center justify-center gap-2">
            <Scale className="h-5 w-5 text-indian-green" />
            {t('legalResearch')}
          </h1>
        </motion.div>

        {/* Chat Messages */}
        <div className="flex-1 overflow-auto px-4 pb-4 space-y-4">
          {messages.length === 0 ? (
            // Welcome Screen
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center h-full py-8"
            >
              <div className="w-16 h-16 rounded-2xl gradient-success flex items-center justify-center mb-4">
                <Sparkles className="h-8 w-8 text-white" />
              </div>
              <h2 className="text-lg font-heading font-semibold text-foreground mb-2">
                AI Legal Research Assistant
              </h2>
              <p className="text-sm text-muted-foreground text-center mb-6 max-w-sm">
                Ask any legal question in Hindi or English. Get instant answers with relevant laws and procedures.
              </p>

              {/* Quick Queries */}
              <div className="w-full max-w-md">
                <p className="text-xs font-medium text-muted-foreground mb-3 text-center">
                  {t('commonQueries')}
                </p>
                <div className="flex flex-wrap justify-center gap-2">
                  {quickQueries.map((q) => (
                    <Button
                      key={q.label}
                      variant="outline"
                      size="sm"
                      onClick={() => handleQuickQuery(q.query)}
                      className="text-xs"
                    >
                      {q.label}
                    </Button>
                  ))}
                </div>
              </div>
            </motion.div>
          ) : (
            <>
              {messages.map((message) => (
                <div key={message.id}>
                  <ChatBubble
                    message={message.content}
                    isUser={message.isUser}
                  />
                  {/* Show relevant laws for AI messages */}
                  {!message.isUser && message.laws && message.laws.length > 0 && (
                    <motion.div
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-2 flex flex-wrap gap-1.5 ml-11"
                    >
                      <BookOpen className="h-3.5 w-3.5 text-muted-foreground mt-0.5" />
                      {message.laws.map((law) => (
                        <Badge key={law} variant="secondary" className="text-xs font-mono">
                          {law}
                        </Badge>
                      ))}
                    </motion.div>
                  )}
                </div>
              ))}

              {isTyping && (
                <ChatBubble message="" isUser={false} isLoading />
              )}

              <div ref={messagesEndRef} />
            </>
          )}
        </div>

        {/* Input Area */}
        <div className="sticky bottom-0 bg-background border-t border-border p-4">
          {/* Quick queries (show if chat started) */}
          {messages.length > 0 && (
            <div className="flex gap-2 mb-3 overflow-x-auto pb-2 -mx-4 px-4">
              {quickQueries.slice(0, 3).map((q) => (
                <Button
                  key={q.label}
                  variant="outline"
                  size="sm"
                  onClick={() => handleQuickQuery(q.query)}
                  className="text-xs whitespace-nowrap flex-shrink-0"
                >
                  {q.label}
                </Button>
              ))}
            </div>
          )}

          <div className="flex gap-2">
            <Button
              variant="outline"
              size="icon"
              className="flex-shrink-0 h-12 w-12"
              onClick={() => {
                // Voice input placeholder
                alert('Voice input coming soon! 🎤');
              }}
            >
              <Mic className="h-5 w-5" />
            </Button>

            <div className="relative flex-1">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder={t('askQuestion')}
                className="h-12 pr-12 text-base"
              />
              <Button
                size="icon"
                onClick={() => handleSend()}
                disabled={!input.trim() || isTyping}
                className="absolute right-1 top-1 h-10 w-10 gradient-success"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <p className="text-xs text-center text-muted-foreground mt-3">
            ⚖️ AI-powered • For informational purposes only
          </p>
        </div>
      </main>
    </div>
  );
};

export default LegalResearch;