import Head from 'next/head';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import BootScreen from '@/components/BootScreen';
import MatrixRain from '@/components/MatrixRain';
import Terminal from '@/components/Terminal';
import SkillsBars from '@/components/SkillsBars';
import HackerWidgets from '@/components/HackerWidgets';
import { bootSequence, profile, skillData } from '@/utils/constants';

export default function Home() {
  const [booted, setBooted] = useState(false);
  const [projects, setProjects] = useState([]);
  const [error, setError] = useState('');
  const [activeCommand, setActiveCommand] = useState('about');

  useEffect(() => {
    const loadProjects = async () => {
      try {
        const res = await fetch('/api/projects');
        const data = await res.json();
        setProjects(data.projects || []);
      } catch (err) {
        setError('Could not fetch GitHub projects right now.');
      }
    };

    loadProjects();
  }, []);

  const handleCommand = (command) => {
    setActiveCommand(command);

    if (command === 'github') {
      window.open(profile.github, '_blank', 'noopener,noreferrer');
    }

    if (command === 'linkedin') {
      window.open(profile.linkedin, '_blank', 'noopener,noreferrer');
    }
  };

  if (!booted) {
    return (
      <>
        <Head>
          <title>Sanjjay Aroumougam | Hacker Portfolio</title>
        </Head>
        <BootScreen lines={bootSequence} onComplete={() => setBooted(true)} />
      </>
    );
  }

  return (
    <>
      <Head>
        <title>Sanjjay Aroumougam | Hacker Portfolio</title>
        <meta name="description" content="Hacker-style cyberpunk portfolio of Sanjjay Aroumougam, full stack developer." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <main className="relative min-h-screen overflow-hidden bg-hacker-bg text-hacker-neon">
        <MatrixRain />
        <div className="terminal-grid pointer-events-none fixed inset-0 z-0" />

        <section className="relative z-10 mx-auto max-w-6xl space-y-6 px-4 py-8 sm:py-10">
          <motion.h1
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="glitch text-2xl font-bold uppercase tracking-[0.2em] sm:text-4xl"
            data-text="SanjjayStars Terminal"
          >
            SanjjayStars Terminal
          </motion.h1>

          <HackerWidgets />
          <Terminal onCommand={handleCommand} />

          <CommandPanels
            command={activeCommand}
            projects={projects}
            error={error}
          />
        </section>
      </main>
    </>
  );
}

function CommandPanels({ command, projects, error }) {
  if (command === 'skills') {
    return <Panel title="Skills Matrix"><SkillsBars skills={skillData} /></Panel>;
  }

  if (command === 'projects') {
    return (
      <Panel title="GitHub Projects">
        {error && <p>{error}</p>}
        <div className="grid gap-4 md:grid-cols-2">
          {projects.map((project) => (
            <a
              key={project.id}
              href={project.url}
              target="_blank"
              rel="noreferrer"
              className="group rounded-md border border-hacker-neon/40 bg-black/70 p-4 transition hover:shadow-neon"
            >
              <h3 className="text-lg font-semibold group-hover:animate-pulse">{project.name}</h3>
              <p className="mt-2 text-sm text-hacker-neon/80">{project.description}</p>
              <div className="mt-3 flex gap-4 text-xs text-hacker-neon/70">
                <span>★ {project.stars}</span>
                <span>{project.language}</span>
              </div>
            </a>
          ))}
        </div>
      </Panel>
    );
  }

  if (command === 'contact') {
    return (
      <Panel title="Secure Contact">
        <ul className="space-y-2 text-sm sm:text-base">
          <li>Email: <span className="text-hacker-neon/80">{profile.email}</span></li>
          <li>GitHub: <a href={profile.github} target="_blank" rel="noreferrer" className="underline">{profile.github}</a></li>
          <li>LinkedIn: <a href={profile.linkedin} target="_blank" rel="noreferrer" className="underline">{profile.linkedin}</a></li>
          <li>Portfolio: <a href={profile.portfolio} target="_blank" rel="noreferrer" className="underline">Live Portfolio</a></li>
          <li>Portfolio Download: <a href={profile.resume} target="_blank" rel="noreferrer" className="underline">Download CV</a></li>
        </ul>
      </Panel>
    );
  }

  if (command === 'sudo access') {
    return (
      <Panel title="Access Layer">
        <p className="text-xl font-bold">ACCESS GRANTED</p>
        <p>Welcome back, Sanjjay Aroumougam.</p>
      </Panel>
    );
  }

  return (
    <Panel title="About Me">
      <p>Name: {profile.name}</p>
      <p>Role: {profile.role}</p>
      <p>Specialization: {profile.specialization.join(', ')}</p>
      <p className="mt-2 text-hacker-neon/85">Bio: {profile.bio}</p>
    </Panel>
  );
}

function Panel({ title, children }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-lg border border-hacker-neon/45 bg-black/85 p-4 shadow-neon"
    >
      <h2 className="mb-3 text-lg font-semibold uppercase tracking-widest">{title}</h2>
      {children}
    </motion.section>
  );
}
