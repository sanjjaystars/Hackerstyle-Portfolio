import { motion } from 'framer-motion';

export default function SkillsBars({ skills }) {
  return (
    <div className="grid gap-4">
      {skills.map((skill, index) => (
        <div key={skill.name} className="rounded-md border border-hacker-neon/40 bg-black/70 p-3">
          <div className="mb-2 flex items-center justify-between text-sm">
            <span>{skill.name}</span>
            <span>{skill.level}%</span>
          </div>
          <div className="h-2 overflow-hidden rounded bg-hacker-dim/40">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${skill.level}%` }}
              transition={{ delay: index * 0.08, duration: 0.7 }}
              className="h-full bg-hacker-neon shadow-[0_0_10px_rgba(0,255,156,0.8)]"
            />
          </div>
        </div>
      ))}
    </div>
  );
}
