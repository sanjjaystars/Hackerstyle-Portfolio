import { useEffect, useState } from 'react';

export default function HackerWidgets() {
  const [stats, setStats] = useState({
    cpu: 21,
    network: 'stable',
    uptime: '00:00:00'
  });

  useEffect(() => {
    const start = Date.now();
    const interval = setInterval(() => {
      const elapsed = Math.floor((Date.now() - start) / 1000);
      const hh = String(Math.floor(elapsed / 3600)).padStart(2, '0');
      const mm = String(Math.floor((elapsed % 3600) / 60)).padStart(2, '0');
      const ss = String(elapsed % 60).padStart(2, '0');

      setStats({
        cpu: Math.floor(20 + Math.random() * 65),
        network: Math.random() > 0.12 ? 'stable' : 're-routing',
        uptime: `${hh}:${mm}:${ss}`
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="grid gap-3 text-xs sm:grid-cols-3 sm:text-sm">
      <Widget label="CPU usage" value={`${stats.cpu}%`} />
      <Widget label="network" value={stats.network} />
      <Widget label="system uptime" value={stats.uptime} />
    </div>
  );
}

function Widget({ label, value }) {
  return (
    <div className="rounded-md border border-hacker-neon/50 bg-black/75 p-2 shadow-neon">
      <p className="text-hacker-neon/70">{label}</p>
      <p className="font-semibold uppercase tracking-wide">{value}</p>
    </div>
  );
}
