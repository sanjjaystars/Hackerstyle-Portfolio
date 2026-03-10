import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';

const initialHistory = [{ command: 'help', output: helpOutput() }];

export default function Terminal({ onCommand }) {
  const [history, setHistory] = useState(initialHistory);
  const [input, setInput] = useState('');

  const placeholder = useMemo(() => 'type `help` to list commands', []);

  const runCommand = (event) => {
    event.preventDefault();
    const command = input.trim().toLowerCase();
    if (!command) return;

    const output = parseCommand(command);
    setHistory((prev) => [...prev, { command, output }]);
    onCommand(command);

    if (command === 'clear') {
      setHistory([]);
    }

    setInput('');
  };

  return (
    <div className="rounded-lg border border-hacker-neon/60 bg-black/90 p-4 shadow-neon">
      <div className="space-y-2 font-mono text-sm text-hacker-neon sm:text-base">
        {history.map((line, idx) => (
          <motion.div key={`${line.command}-${idx}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <p>
              <span className="text-hacker-neon/70">visitor@shell</span>:~$ {line.command}
            </p>
            <pre className="whitespace-pre-wrap text-hacker-neon">{line.output}</pre>
          </motion.div>
        ))}
      </div>

      <form onSubmit={runCommand} className="mt-3 flex items-center gap-2 border-t border-hacker-neon/30 pt-3">
        <label htmlFor="terminal-command" className="text-hacker-neon/70">
          &gt;
        </label>
        <input
          id="terminal-command"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder={placeholder}
          autoComplete="off"
          className="w-full bg-transparent text-hacker-neon outline-none placeholder:text-hacker-neon/40"
        />
        <span className="h-5 w-2 animate-blink bg-hacker-neon" />
      </form>
    </div>
  );
}

function parseCommand(command) {
  switch (command) {
    case 'help':
      return helpOutput();
    case 'about':
      return 'loading profile: Sanjjay Aroumougam...';
    case 'projects':
      return 'fetching repositories from github.com/sanjjaystars ...';
    case 'skills':
      return 'rendering skills matrix...';
    case 'github':
      return 'opening github profile...';
    case 'linkedin':
      return 'opening linkedin profile...';
    case 'contact':
      return 'loading secure contact endpoint...';
    case 'sudo access':
      return 'ACCESS GRANTED\nWelcome back, Sanjjay.';
    case 'clear':
      return 'clearing terminal...';
    default:
      return `command not found: ${command}`;
  }
}

function helpOutput() {
  return `commands available:
about        -> about me
projects     -> view projects
skills       -> technical skills
github       -> open github
linkedin     -> open linkedin
contact      -> contact information
sudo access  -> privileged message
clear        -> clear terminal`;
}
