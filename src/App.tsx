/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowLeft, Heart, Music, Image as ImageIcon, Mail } from "lucide-react";

// --- Types ---
type Screen = "passcode" | "selection" | "gallery" | "letter" | "music";

// --- Components ---

const PasscodeScreen = ({ onCorrectPasscode }: { onCorrectPasscode: () => void }) => {
  const [passcode, setPasscode] = useState<string>("");
  const CORRECT_PASSCODE = "1202"; // Example passcode

  const handleKeyPress = (num: string) => {
    if (passcode.length < 4) {
      const newPasscode = passcode + num;
      setPasscode(newPasscode);
      if (newPasscode === CORRECT_PASSCODE) {
        setTimeout(onCorrectPasscode, 500);
      } else if (newPasscode.length === 4) {
        setTimeout(() => setPasscode(""), 500);
      }
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 text-gray-800">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <h1 className="text-4xl font-bold tracking-widest mb-2">ENTER CODE</h1>
        <p className="text-sm opacity-60 italic">the little place is just for you</p>
      </motion.div>

      <div className="flex gap-4 mb-12">
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className={`w-4 h-4 rounded-full border-2 border-gray-800 transition-colors duration-300 ${
              passcode.length > i ? "bg-gray-800" : "bg-transparent"
            }`}
          />
        ))}
      </div>

      <div className="grid grid-cols-3 gap-6 max-w-xs w-full">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
          <button
            key={num}
            onClick={() => handleKeyPress(num.toString())}
            className="w-16 h-16 rounded-full border border-gray-300 flex items-center justify-center text-2xl font-medium hover:bg-gray-100 active:scale-95 transition-all"
          >
            {num}
          </button>
        ))}
        <div />
        <button
          onClick={() => handleKeyPress("0")}
          className="w-16 h-16 rounded-full border border-gray-300 flex items-center justify-center text-2xl font-medium hover:bg-gray-100 active:scale-95 transition-all"
        >
          0
        </button>
        <div />
      </div>

      <p className="mt-12 text-xs opacity-40">Due: the day everything started</p>
    </div>
  );
};

const SelectionScreen = ({ onSelect }: { onSelect: (screen: Screen) => void }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 text-gray-800">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center mb-12"
      >
        <h1 className="text-4xl font-bold tracking-widest mb-2">CHOOSE YOUR GIFT</h1>
        <p className="text-sm opacity-60 italic">choose wisely, baby</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl">
        {[
          { id: "gallery", icon: <ImageIcon size={32} />, label: "Gallery", img: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExNHJqZ3R6Z3R6Z3R6Z3R6Z3R6Z3R6Z3R6Z3R6Z3R6Z3R6Z3R6JmVwPXYxX2ludGVybmFsX2dpZl9ieV9pZCZjdD1z/v6aOebdEG8wS769xPz/giphy.gif" },
          { id: "letter", icon: <Mail size={32} />, label: "Letter", img: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExNHJqZ3R6Z3R6Z3R6Z3R6Z3R6Z3R6Z3R6Z3R6Z3R6Z3R6Z3R6JmVwPXYxX2ludGVybmFsX2dpZl9ieV9pZCZjdD1z/L95W4M8p2pX9pX9pX9/giphy.gif" },
          { id: "music", icon: <Music size={32} />, label: "Music", img: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExNHJqZ3R6Z3R6Z3R6Z3R6Z3R6Z3R6Z3R6Z3R6Z3R6Z3R6Z3R6JmVwPXYxX2ludGVybmFsX2dpZl9ieV9pZCZjdD1z/v6aOebdEG8wS769xPz/giphy.gif" },
        ].map((item, idx) => (
          <motion.button
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            onClick={() => onSelect(item.id as Screen)}
            className="bg-white/40 backdrop-blur-sm rounded-2xl p-6 flex flex-col items-center gap-4 border border-white/50 shadow-xl hover:scale-105 transition-transform group"
          >
            <div className="w-32 h-32 rounded-xl overflow-hidden bg-pink-100 flex items-center justify-center">
               <img src={item.img} alt={item.label} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
            <div className="flex items-center gap-2 font-bold text-lg group-hover:text-pink-600 transition-colors">
              {item.icon}
              {item.label}
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  );
};

const GalleryView = ({ onBack }: { onBack: () => void }) => {
  const photos = [
    { src: "https://picsum.photos/seed/love1/400/500", caption: "The first meeting", rotation: "-rotate-3" },
    { src: "https://picsum.photos/seed/love2/400/500", caption: "I didn't realize it then... but I was already falling", rotation: "rotate-2" },
    { src: "https://picsum.photos/seed/love3/400/500", caption: "Our first trip", rotation: "-rotate-2" },
    { src: "https://picsum.photos/seed/love4/400/500", caption: "The beginning, when everything was new", rotation: "rotate-3" },
  ];

  return (
    <div className="min-h-screen p-6 flex flex-col items-center">
      <button onClick={onBack} className="absolute top-6 left-6 p-2 rounded-full bg-white/50 hover:bg-white transition-colors">
        <ArrowLeft size={24} />
      </button>
      
      <h1 className="text-4xl font-bold tracking-widest mb-12 mt-8">GALLERY</h1>

      <div className="flex flex-col gap-12 max-w-md w-full pb-20">
        {photos.map((photo, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className={`bg-white p-4 pb-12 shadow-2xl ${photo.rotation} hover:rotate-0 transition-transform duration-500`}
          >
            <div className="aspect-[4/5] bg-gray-100 overflow-hidden mb-4">
              <img src={photo.src} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
            <p className="font-serif italic text-sm text-center text-gray-600">{photo.caption}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

const LetterView = ({ onBack }: { onBack: () => void }) => {
  return (
    <div className="min-h-screen p-6 flex flex-col items-center justify-center">
      <button onClick={onBack} className="absolute top-6 left-6 p-2 rounded-full bg-white/50 hover:bg-white transition-colors">
        <ArrowLeft size={24} />
      </button>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white/60 backdrop-blur-md p-8 md:p-12 rounded-3xl shadow-2xl max-w-2xl w-full border border-white/50"
      >
        <h1 className="text-3xl font-bold mb-6 text-pink-700 font-serif italic">Happy Monthsary love!</h1>
        <div className="space-y-4 text-gray-800 leading-relaxed font-serif text-lg">
          <p>It's kind of crazy when I think about it... how everything started, how we slowly became closer, and how everything so simple turned into something that means so much to me now.</p>
          <p>I may not always say it, but you've become a really important part of my life. You're not just someone I talk to every day—you're my peace, and the person I always look for when something good or bad happens.</p>
          <p>There are times when things aren't perfect, when we get annoyed, or when life gets a little overwhelming, but even then, I still choose you. Not just because I love you, but because being with you feels right in a way I can't really explain.</p>
          <p>I love the little things about you. The way you smile, the way you talk, even the little things you probably don't even notice. I notice them, and they make me realize how lucky I am.</p>
          <p>Thank you for staying with me.</p>
          <p>Thank you for understanding me, even when I'm not at my best.</p>
          <p>Thank you for being patient, for caring, and for just being you.</p>
        </div>
        <div className="mt-8 flex justify-end">
          <Heart className="text-pink-500 fill-pink-500" size={32} />
        </div>
      </motion.div>
    </div>
  );
};

const MusicView = ({ onBack }: { onBack: () => void }) => {
  return (
    <div className="min-h-screen p-6 flex flex-col items-center justify-center">
      <button onClick={onBack} className="absolute top-6 left-6 p-2 rounded-full bg-white/50 hover:bg-white transition-colors">
        <ArrowLeft size={24} />
      </button>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-3xl aspect-video bg-black rounded-3xl shadow-2xl overflow-hidden"
      >
        <iframe
          width="100%"
          height="100%"
          src="https://www.youtube.com/embed/8n_V2-O4Z40?autoplay=1"
          title="Tahanan - Adie"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
      </motion.div>
      <h2 className="mt-8 text-2xl font-bold tracking-widest text-gray-800">OUR SONG</h2>
      <p className="text-pink-600 font-medium">Tahanan - Adie</p>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [screen, setScreen] = useState<Screen>("passcode");

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#d4fc79] to-[#96e6a1] selection:bg-pink-200">
      <AnimatePresence mode="wait">
        {screen === "passcode" && (
          <motion.div
            key="passcode"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <PasscodeScreen onCorrectPasscode={() => setScreen("selection")} />
          </motion.div>
        )}

        {screen === "selection" && (
          <motion.div
            key="selection"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <SelectionScreen onSelect={(s) => setScreen(s)} />
          </motion.div>
        )}

        {screen === "gallery" && (
          <motion.div
            key="gallery"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
          >
            <GalleryView onBack={() => setScreen("selection")} />
          </motion.div>
        )}

        {screen === "letter" && (
          <motion.div
            key="letter"
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -100 }}
          >
            <LetterView onBack={() => setScreen("selection")} />
          </motion.div>
        )}

        {screen === "music" && (
          <motion.div
            key="music"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.2 }}
          >
            <MusicView onBack={() => setScreen("selection")} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
