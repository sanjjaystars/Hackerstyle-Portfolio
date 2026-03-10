import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function BootScreen({ lines, onComplete }) {
  const [visibleLines, setVisibleLines] = useState([]);

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index < lines.length) {
        setVisibleLines((prev) => [...prev, lines[index]]);
        index += 1;
      } else {
        clearInterval(interval);
        setTimeout(onComplete, 700);
      }
    }, 700);

    return () => clearInterval(interval);
  }, [lines, onComplete]);

  return (
    <div className="flex h-screen items-center justify-center bg-hacker-bg px-4">
      <div className="w-full max-w-3xl rounded-md border border-hacker-neon/45 bg-black/95 p-6 shadow-neon">
        {visibleLines.map((line, idx) => (
          <motion.p
            key={line}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.25, delay: idx * 0.03 }}
            className="text-sm text-hacker-neon sm:text-lg"
          >
            &gt; {line}
          </motion.p>
        ))}
        <span className="mt-3 inline-block h-5 w-2 animate-blink bg-hacker-neon" />
      </div>
    </div>
  );
}
