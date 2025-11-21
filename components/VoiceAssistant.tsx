
import React, { useState, useRef, useEffect, useCallback } from 'react';
import { GoogleGenAI, LiveServerMessage, Modality, Blob } from '@google/genai';

// Helper functions for audio encoding/decoding
function encode(bytes: Uint8Array) {
    let binary = '';
    const len = bytes.byteLength;
    for (let i = 0; i < len; i++) {
        binary += String.fromCharCode(bytes[i]);
    }
    return btoa(binary);
}

function decode(base64: string) {
    const binaryString = atob(base64);
    const len = binaryString.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
        bytes[i] = binaryString.charCodeAt(i);
    }
    return bytes;
}

// FIX: Fixed typo from Uint8A rray to Uint8Array
async function decodeAudioData(data: Uint8Array, ctx: AudioContext, sampleRate: number, numChannels: number): Promise<AudioBuffer> {
    const dataInt16 = new Int16Array(data.buffer);
    const frameCount = dataInt16.length / numChannels;
    const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);
    for (let channel = 0; channel < numChannels; channel++) {
        const channelData = buffer.getChannelData(channel);
        for (let i = 0; i < frameCount; i++) {
            channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
        }
    }
    return buffer;
}


const MicIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
        <path d="M8.25 4.5a3.75 3.75 0 1 1 7.5 0v8.25a3.75 3.75 0 1 1-7.5 0V4.5Z" />
        <path d="M6 10.5a.75.75 0 0 1 .75.75v1.5a5.25 5.25 0 1 0 10.5 0v-1.5a.75.75 0 0 1 1.5 0v1.5a6.75 6.75 0 1 1-13.5 0v-1.5A.75.75 0 0 1 6 10.5Z" />
    </svg>
);

const StopIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
        <path fillRule="evenodd" d="M4.5 7.5a3 3 0 0 1 3-3h9a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3h-9a3 3 0 0 1-3-3v-9Z" clipRule="evenodd" />
    </svg>
);


const VoiceAssistant: React.FC = () => {
    const [isActive, setIsActive] = useState(false);
    const [isListening, setIsListening] = useState(false);
    const [transcription, setTranscription] = useState<{ speaker: 'user' | 'model', text: string }[]>([]);
    const sessionPromise = useRef<any>(null);
    const mediaStream = useRef<MediaStream | null>(null);
    const inputAudioContext = useRef<AudioContext | null>(null);
    const outputAudioContext = useRef<AudioContext | null>(null);
    const scriptProcessor = useRef<ScriptProcessorNode | null>(null);
    const mediaStreamSource = useRef<MediaStreamAudioSourceNode | null>(null);

    const startConversation = async () => {
        if (!process.env.API_KEY) {
            alert("API Key is not configured.");
            return;
        }

        setIsActive(true);
        setIsListening(true);
        setTranscription([]);

        try {
            mediaStream.current = await navigator.mediaDevices.getUserMedia({ audio: true });
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
            
            inputAudioContext.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
            outputAudioContext.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
            
            let nextStartTime = 0;
            const sources = new Set<AudioBufferSourceNode>();
            
            let currentInputTranscription = '';
            let currentOutputTranscription = '';

            sessionPromise.current = ai.live.connect({
                model: 'gemini-2.5-flash-native-audio-preview-09-2025',
                config: {
                    responseModalities: [Modality.AUDIO],
                    inputAudioTranscription: {},
                    outputAudioTranscription: {},
                    systemInstruction: 'You are a news assistant. Provide concise and accurate news updates.'
                },
                callbacks: {
                    onopen: () => {
                        if (!mediaStream.current || !inputAudioContext.current) return;
                        mediaStreamSource.current = inputAudioContext.current.createMediaStreamSource(mediaStream.current);
                        scriptProcessor.current = inputAudioContext.current.createScriptProcessor(4096, 1, 1);
                        
                        scriptProcessor.current.onaudioprocess = (audioProcessingEvent) => {
                            const inputData = audioProcessingEvent.inputBuffer.getChannelData(0);
                            const l = inputData.length;
                            const int16 = new Int16Array(l);
                             for (let i = 0; i < l; i++) {
                                int16[i] = inputData[i] * 32768;
                            }
                            const pcmBlob: Blob = {
                                data: encode(new Uint8Array(int16.buffer)),
                                mimeType: 'audio/pcm;rate=16000',
                            };

                            if (sessionPromise.current) {
                                sessionPromise.current.then((session: any) => {
                                    session.sendRealtimeInput({ media: pcmBlob });
                                });
                            }
                        };
                        mediaStreamSource.current.connect(scriptProcessor.current);
                        scriptProcessor.current.connect(inputAudioContext.current.destination);
                    },
                    onmessage: async (message: LiveServerMessage) => {
                        if (message.serverContent?.inputTranscription) {
                            const text = message.serverContent.inputTranscription.text;
                             currentInputTranscription += text;
                             if(text) setTranscription(prev => [...prev, { speaker: 'user', text }]);
                        } else if (message.serverContent?.outputTranscription) {
                            const text = message.serverContent.outputTranscription.text;
                            currentOutputTranscription += text;
                            if(text) setTranscription(prev => [...prev, { speaker: 'model', text }]);
                        }

                        if (message.serverContent?.turnComplete) {
                            currentInputTranscription = '';
                            currentOutputTranscription = '';
                        }
                        
                        const base64Audio = message.serverContent?.modelTurn?.parts[0]?.inlineData?.data;
                        if (base64Audio && outputAudioContext.current) {
                            nextStartTime = Math.max(nextStartTime, outputAudioContext.current.currentTime);
                            const audioBuffer = await decodeAudioData(decode(base64Audio), outputAudioContext.current, 24000, 1);
                            const source = outputAudioContext.current.createBufferSource();
                            source.buffer = audioBuffer;
                            source.connect(outputAudioContext.current.destination);
                            source.addEventListener('ended', () => { sources.delete(source); });
                            source.start(nextStartTime);
                            nextStartTime = nextStartTime + audioBuffer.duration;
                            sources.add(source);
                        }
                    },
                    onerror: (e: ErrorEvent) => console.error("Live API Error:", e),
                    onclose: (e: CloseEvent) => console.log("Live API Closed"),
                },
            });

        } catch (error) {
            console.error("Failed to start conversation:", error);
            setIsActive(false);
            setIsListening(false);
        }
    };

    const stopConversation = useCallback(async () => {
        setIsListening(false);
        setIsActive(false);
        
        if (sessionPromise.current) {
            const session = await sessionPromise.current;
            session.close();
            sessionPromise.current = null;
        }

        if (mediaStream.current) {
            mediaStream.current.getTracks().forEach(track => track.stop());
            mediaStream.current = null;
        }

        if(scriptProcessor.current) {
            scriptProcessor.current.disconnect();
            scriptProcessor.current = null;
        }
        if(mediaStreamSource.current) {
            mediaStreamSource.current.disconnect();
            mediaStreamSource.current = null;
        }

        if (inputAudioContext.current && inputAudioContext.current.state !== 'closed') {
            await inputAudioContext.current.close();
            inputAudioContext.current = null;
        }
        if (outputAudioContext.current && outputAudioContext.current.state !== 'closed') {
            await outputAudioContext.current.close();
            outputAudioContext.current = null;
        }
    }, []);

    useEffect(() => {
        return () => {
            if (isListening) {
                stopConversation();
            }
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isListening]);


    return (
        <>
            <button
                onClick={isListening ? stopConversation : startConversation}
                className={`fixed bottom-6 right-6 z-20 p-4 rounded-full text-white shadow-lg transition-colors duration-300 ${isListening ? 'bg-red-600 hover:bg-red-700 animate-pulse' : 'bg-brand-accent hover:bg-indigo-700'}`}
                aria-label={isListening ? 'Stop Conversation' : 'Start Conversation'}
            >
                {isListening ? <StopIcon /> : <MicIcon />}
            </button>
            {isActive && (
                <div className="fixed inset-0 bg-black bg-opacity-70 z-10 flex items-center justify-center p-4" onClick={stopConversation}>
                    <div className="bg-brand-secondary rounded-lg w-full max-w-2xl h-3/4 max-h-[80vh] flex flex-col p-6" onClick={(e) => e.stopPropagation()}>
                        <h2 className="text-2xl font-bold mb-4">Live News Assistant</h2>
                        <div className="flex-grow bg-brand-primary p-4 rounded-md overflow-y-auto">
                            {transcription.map((entry, index) => (
                                <p key={index} className={`mb-2 ${entry.speaker === 'user' ? 'text-brand-text-secondary' : 'text-white'}`}>
                                    <span className="font-bold capitalize">{entry.speaker}: </span>{entry.text}
                                </p>
                            ))}
                              {isListening && <div className="text-brand-accent">Listening...</div>}
                        </div>
                        <button onClick={stopConversation} className="mt-4 bg-red-600 text-white py-2 px-4 rounded-md hover:bg-red-700 transition-colors">
                            End Conversation
                        </button>
                    </div>
                </div>
            )}
        </>
    );
};

export default VoiceAssistant;
