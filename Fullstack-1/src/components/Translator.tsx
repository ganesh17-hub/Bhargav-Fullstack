import { useState } from 'react';
import { INDIAN_LANGUAGES } from '../utils/languages';
import { useSpeech } from '../hooks/useSpeech';
import { translateText } from '../utils/translator';
import { speakText } from '../utils/speaker';
import { Mic, MicOff } from 'lucide-react';

export default function Translator() {
  const [langA, setLangA] = useState('en-IN');
  const [langB, setLangB] = useState('hi-IN');

  const [textA, setTextA] = useState(''); 
  const [textB, setTextB] = useState(''); 

  const handleTranslateFromA = async (text: string) => {
    setTextA(text);
    setTextB('Translating...');
    const translated = await translateText(text, langA, langB);
    setTextB(translated);
    speakText(translated, langB);
  };

  const handleTranslateFromB = async (text: string) => {
    setTextB(text);
    setTextA('Translating...');
    const translated = await translateText(text, langB, langA);
    setTextA(translated);
    speakText(translated, langA);
  };

  const speechA = useSpeech(langA, handleTranslateFromA);
  const speechB = useSpeech(langB, handleTranslateFromB);

  return (
    <div className="translator-container">
      {/* Panel A */}
      <div className={`panel panel-a ${speechA.isListening ? 'active' : ''}`}>
        <div className="panel-header">
          <select 
            value={langA} 
            onChange={e => setLangA(e.target.value)}
            className="language-select"
          >
            {INDIAN_LANGUAGES.map(l => (
              <option key={l.code} value={l.code}>{l.name}</option>
            ))}
          </select>
        </div>
        
        <div className="panel-content">
          <p className="transcript-text">
             {speechA.isListening ? speechA.transcript || 'Listening...' : textA || 'Tap the mic to speak'}
          </p>
        </div>

        <div className="panel-footer">
          <button 
            onClick={speechA.isListening ? speechA.stopListening : speechA.startListening}
            className={`mic-button ${speechA.isListening ? 'listening' : 'idle-a'}`}
          >
            {speechA.isListening ? <MicOff size={32} /> : <Mic size={32} />}
          </button>
        </div>
      </div>

      {/* Panel B */}
      <div className={`panel panel-b ${speechB.isListening ? 'active' : ''}`}>
        <div className="panel-header">
          <select 
            value={langB} 
            onChange={e => setLangB(e.target.value)}
            className="language-select"
          >
            {INDIAN_LANGUAGES.map(l => (
              <option key={l.code} value={l.code}>{l.name}</option>
            ))}
          </select>
        </div>
        
        <div className="panel-content">
          <p className="transcript-text">
             {speechB.isListening ? speechB.transcript || 'Listening...' : textB || 'Tap the mic to speak'}
          </p>
        </div>

        <div className="panel-footer">
          <button 
            onClick={speechB.isListening ? speechB.stopListening : speechB.startListening}
            className={`mic-button ${speechB.isListening ? 'listening' : 'idle-b'}`}
          >
            {speechB.isListening ? <MicOff size={32} /> : <Mic size={32} />}
          </button>
        </div>
      </div>
    </div>
  );
}
