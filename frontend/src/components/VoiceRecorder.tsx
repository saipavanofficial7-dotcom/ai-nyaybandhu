import { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Mic, Square, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

interface VoiceRecorderProps {
    onTranscription: (text: string) => void;
}

export const VoiceRecorder = ({ onTranscription }: VoiceRecorderProps) => {
    const [isRecording, setIsRecording] = useState(false);
    const [isTranscribing, setIsTranscribing] = useState(false);
    const mediaRecorderRef = useRef<MediaRecorder | null>(null);
    const audioChunksRef = useRef<Blob[]>([]);

    const startRecording = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            const mediaRecorder = new MediaRecorder(stream);
            mediaRecorderRef.current = mediaRecorder;
            audioChunksRef.current = [];

            mediaRecorder.ondataavailable = (event) => {
                if (event.data.size > 0) {
                    audioChunksRef.current.push(event.data);
                }
            };

            mediaRecorder.onstop = async () => {
                const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
                await handleTranscription(audioBlob);
                stream.getTracks().forEach(track => track.stop());
            };

            mediaRecorder.start();
            setIsRecording(true);
        } catch (err) {
            console.error('Error accessing microphone:', err);
            toast.error('Could not access microphone. Please check permissions.');
        }
    };

    const stopRecording = () => {
        if (mediaRecorderRef.current && isRecording) {
            mediaRecorderRef.current.stop();
            setIsRecording(false);
        }
    };

    const handleTranscription = async (blob: Blob) => {
        setIsTranscribing(true);
        const formData = new FormData();
        formData.append('audio', blob, 'recording.webm');

        try {
            const API_BASE = 'http://localhost:5000/api';
            const response = await fetch(`${API_BASE}/ai/transcribe`, {
                method: 'POST',
                body: formData,
                // Authentication would go here if needed
                headers: {
                    'Authorization': `Bearer ${localStorage.getItem('token')}` // Placeholder
                }
            });

            if (!response.ok) throw new Error('Transcription failed');

            const data = await response.json();
            onTranscription(data.text);
            toast.success('Voice transcribed successfully!');
        } catch (error) {
            console.error('Transcription error:', error);
            toast.error('Failed to transcribe audio.');
        } finally {
            setIsTranscribing(false);
        }
    };

    return (
        <div className="flex items-center gap-2">
            {isRecording ? (
                <Button
                    type="button"
                    variant="destructive"
                    size="sm"
                    onClick={stopRecording}
                    className="rounded-full h-10 w-10 p-0 animate-pulse"
                >
                    <Square className="h-4 w-4" />
                </Button>
            ) : (
                <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={startRecording}
                    disabled={isTranscribing}
                    className="rounded-full h-10 w-10 p-0 border-primary/30 text-primary hover:bg-primary/5"
                >
                    {isTranscribing ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                        <Mic className="h-4 w-4" />
                    )}
                </Button>
            )}
            {isRecording && (
                <span className="text-xs font-medium text-destructive animate-pulse">
                    Recording...
                </span>
            )}
            {isTranscribing && (
                <span className="text-xs font-medium text-primary animate-pulse">
                    Transcribing...
                </span>
            )}
        </div>
    );
};
