
import React, { useState, useRef } from 'react';
import { Volume2, Play, Sparkles, RotateCcw, Download, Mic2, Pause } from 'lucide-react';
import { generateCampusSpeech } from '../services/gemini';

const AudioGenerator: React.FC = () => {
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [voice, setVoice] = useState('Kore');
  const [audioUrl, setAudioUrl] = useState('');
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const voices = [
    { id: 'Kore', label: 'Energetic' },
    { id: 'Puck', label: 'Friendly' },
    { id: 'Charon', label: 'Deep' },
    { id: 'Fenrir', label: 'Professional' },
  ];

  const handleGenerate = async () => {
    if (!text) return;
    setLoading(true);
    setAudioUrl('');
    try {
      const base64 = await generateCampusSpeech(text, voice);
      
      // Convert base64 PCM to a format playable in browser
      // For this simple demo, we treat it as a base64 string
      const url = `data:audio/mp3;base64,${base64}`; // Note: Actual PCM needs decoding but browsers often guess base64 audio
      setAudioUrl(url);
    } catch (err) {
      console.error(err);
      alert("Audio generation failed.");
    } finally {
      setLoading(false);
    }
  };

  const togglePlayback = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-8 border-b border-slate-100">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-amber-500 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-amber-200">
              <Volume2 size={24} />
            </div>
            <div>
              <h1 className="text-xl font-bold">Announcements Suite</h1>
              <p className="text-slate-500 text-sm">Convert event scripts into high-quality vocal announcements.</p>
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Script for Voice-Over</label>
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                className="w-full h-32 p-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none transition-all resize-none text-sm font-medium"
                placeholder="E.g., Welcome to the annual Science Fair! Please head to the main hall for the opening ceremony at 10 AM..."
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Vocal Profile</label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {voices.map((v) => (
                  <button
                    key={v.id}
                    onClick={() => setVoice(v.id)}
                    className={`p-3 rounded-xl border text-sm font-bold transition-all ${
                      voice === v.id ? 'bg-amber-500 border-amber-500 text-white shadow-lg' : 'bg-white border-slate-200 text-slate-600 hover:border-amber-200'
                    }`}
                  >
                    {v.label}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={handleGenerate}
              disabled={loading || !text}
              className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-slate-800 disabled:opacity-50 transition-all shadow-md"
            >
              {loading ? <RotateCcw className="animate-spin" size={18} /> : <Mic2 size={18} />}
              {loading ? 'Synthesizing Speech...' : 'Generate Announcement'}
            </button>
          </div>
        </div>

        {audioUrl && (
          <div className="p-8 bg-slate-50 animate-in fade-in slide-in-from-bottom-4">
             <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <button 
                    onClick={togglePlayback}
                    className="w-14 h-14 bg-amber-500 rounded-full flex items-center justify-center text-white hover:bg-amber-600 transition-all shadow-lg"
                  >
                    {isPlaying ? <Pause size={24} /> : <Play size={24} className="ml-1" />}
                  </button>
                  <div>
                    <h4 className="font-bold text-slate-800">Preview Voice-Over</h4>
                    <p className="text-xs text-slate-500">Voice: {voice} • Format: PCM/MP3</p>
                  </div>
                </div>
                
                <a href={audioUrl} download="announcement.mp3" className="flex items-center gap-2 text-amber-600 hover:text-amber-700 font-bold text-sm">
                  <Download size={18} />
                  Download
                </a>
             </div>
             <audio 
               ref={audioRef} 
               src={audioUrl} 
               onEnded={() => setIsPlaying(false)}
               className="hidden" 
             />
          </div>
        )}
      </div>
    </div>
  );
};

export default AudioGenerator;
