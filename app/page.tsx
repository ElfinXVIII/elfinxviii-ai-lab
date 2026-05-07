"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const stages = ["Ideas", "Script", "Recording", "Editing", "Ready", "Posted"];

const defaultWeeklyPlan = [
  { day: "LUN", content: "3 TikTok meta FC26", stream: "No stream", recording: "Clip gameplay", goal: "Costanza" },
  { day: "MAR", content: "Clip Weekend League", stream: "20:30 Road to Rank 1", recording: "Momenti clutch", goal: "Retention" },
  { day: "MER", content: "Tutorial tattica", stream: "No stream", recording: "Modulo meta", goal: "Salvataggi" },
  { day: "GIO", content: "Challenge FC26", stream: "21:00 FUT Champions Prep", recording: "Challenge live", goal: "Commenti" },
  { day: "VEN", content: "Pack opening + shorts", stream: "20:30 Weekend League", recording: "Pack reaction", goal: "Clip virali" },
  { day: "SAB", content: "Best moments live", stream: "18:00 WL Grind", recording: "Best goals", goal: "Community" },
  { day: "DOM", content: "Recap settimana", stream: "No stream", recording: "Recap risultati", goal: "Fidelizzazione" },
];

const initialAgents = [
  { name: "ElfBoss", role: "Chief AI Operator", status: "Working", task: "Coordina il team 24/7", color: "bg-yellow-400", hair: "bg-black", quote: "Dammi una missione. Io faccio lavorare tutti." },
  { name: "ElfCoach", role: "FC26 Meta", status: "Idle", task: "In attesa", color: "bg-green-500", hair: "bg-emerald-950", quote: "Analizzo meta, tattiche e gameplay." },
  { name: "ElfScript", role: "TikTok Scripts", status: "Idle", task: "In attesa", color: "bg-pink-500", hair: "bg-purple-950", quote: "Creo hook, script e CTA virali." },
  { name: "ElfClipper", role: "Clip Hunter", status: "Idle", task: "In attesa", color: "bg-red-500", hair: "bg-red-950", quote: "Trovo i momenti migliori da trasformare in clip." },
  { name: "ElfGrowth", role: "Analytics", status: "Idle", task: "In attesa", color: "bg-blue-500", hair: "bg-blue-950", quote: "Studio retention, views e pattern virali." },
  { name: "ElfTrader", role: "UT Market", status: "Idle", task: "In attesa", color: "bg-orange-500", hair: "bg-orange-950", quote: "Controllo mercato Ultimate Team e SBC." },
  { name: "ElfMotivator", role: "Mindset Coach", status: "Idle", task: "In attesa", color: "bg-purple-500", hair: "bg-slate-950", quote: "Ti tengo disciplinato. Niente scuse." },
  { name: "ElfManager", role: "Collaborations", status: "Idle", task: "In attesa", color: "bg-cyan-500", hair: "bg-cyan-950", quote: "Gestisco collab, sponsor e networking." },
  { name: "ElfPlanner", role: "Calendar", status: "Idle", task: "In attesa", color: "bg-lime-500", hair: "bg-lime-950", quote: "Organizzo calendario, live e contenuti." },
];

function PixelAgent({ agent }: { agent: any }) {
  return (
    <div className="relative scale-90">
      <div className={`w-7 h-3 ${agent.hair} mx-auto rounded-t-sm border-x border-t border-black`} />
      <div className="relative w-7 h-6 bg-[#FFD6B3] mx-auto border-x border-b border-black">
        <div className="absolute top-2 left-1 w-1 h-1 bg-black" />
        <div className="absolute top-2 right-1 w-1 h-1 bg-black" />
        <div className="absolute bottom-1 left-3 w-2 h-[1px] bg-black" />
      </div>
      <div className={`relative w-8 h-8 ${agent.color} mx-auto border-2 border-black`}>
        <div className="absolute top-1 left-1 w-1 h-5 bg-white/30" />
        {agent.name === "ElfBoss" && (
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 text-[12px]">👑</div>
        )}
      </div>
      <div className="flex justify-center gap-1">
        <div className="w-3 h-4 bg-slate-300 border border-black" />
        <div className="w-3 h-4 bg-slate-300 border border-black" />
      </div>
      <div className="absolute -inset-2 blur-xl bg-cyan-400 opacity-20" />
    </div>
  );
}

export default function Home() {
  const [command, setCommand] = useState("");
  const [agents, setAgents] = useState(initialAgents);
  const [selectedAgent, setSelectedAgent] = useState<any>(initialAgents[0]);
  const [mainMission, setMainMission] = useState("Nessuna missione attiva");
  const [bossResponse, setBossResponse] = useState("In attesa di una task da ElfinXVIII.");
  const [progress, setProgress] = useState(12);
  const [weeklyPlan, setWeeklyPlan] = useState(defaultWeeklyPlan);
  const [nextActions, setNextActions] = useState<string[]>([
    "Dai una missione a ElfBoss",
    "Scegli se vuoi piano contenuti, live o crescita",
    "Clicca un agente per vedere il suo ruolo",
  ]);

  const [logs, setLogs] = useState([
    "ElfBoss è online e controlla il team 24/7",
    "ElfPlanner ha preparato calendario settimanale",
    "ElfinXVIII AI Lab operativo",
  ]);

  const [tasks, setTasks] = useState(["Analisi meta FC26", "Calendario live", "Hook TikTok"]);
  const [floating, setFloating] = useState<string[]>(["AI Lab online", "ElfBoss operativo"]);

  function addFloating(message: string) {
    setFloating((prev) => [message, ...prev].slice(0, 5));
    setTimeout(() => setFloating((prev) => prev.filter((item) => item !== message)), 4200);
  }

  async function sendCommand() {
    if (!command.trim()) return;

    const userCommand = command.trim();

    setCommand("");
    setMainMission("Connessione a ElfBoss AI...");
    setBossResponse("Sto elaborando la missione e distribuendo task ai 9 agenti.");
    setProgress(15);
    setTasks((prev) => [userCommand, ...prev]);

    addFloating("Connessione AI...");
    addFloating("ElfBoss sta pensando...");

    try {
      const res = await fetch("/api/elfboss", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ command: userCommand }),
      });

      const data = await res.json();

      setMainMission(data.mainMission || userCommand);
      setBossResponse(data.bossResponse || "Missione ricevuta.");
      setProgress(100);

      if (Array.isArray(data.logs)) {
        setLogs((prev) => [...data.logs, ...prev]);
      }

      if (Array.isArray(data.weeklyPlan) && data.weeklyPlan.length > 0) {
        setWeeklyPlan(
          data.weeklyPlan.map((d: any) => ({
            day: d.day || "Giorno",
            content: d.content || "Contenuto da definire",
            stream: d.stream || "No stream",
            recording: d.recording || "Recording da definire",
            goal: d.goal || "Obiettivo da definire",
          }))
        );
      }

      if (Array.isArray(data.nextActions)) {
        setNextActions(data.nextActions);
      }

      const agentTasks = data.agentTasks || {};

      setAgents((prev) =>
        prev.map((agent) => ({
          ...agent,
          status: agent.name === "ElfBoss" ? "Working" : "Working",
          task: agentTasks[agent.name] || agent.task,
          quote: agentTasks[agent.name] || agent.quote,
        }))
      );

      setSelectedAgent((prev: any) => {
        const updatedTask = agentTasks?.[prev?.name];
        return updatedTask ? { ...prev, task: updatedTask, quote: updatedTask } : prev;
      });

      addFloating("Missione AI completata");
      addFloating("Task assegnate agli agenti");
      addFloating("Calendario aggiornato");
    } catch (error) {
      console.error(error);
      setBossResponse("Errore connessione OpenAI.");
      addFloating("Errore AI");
    }
  }

  return (
    <main className="min-h-screen bg-[#070B1A] text-white p-6 overflow-hidden">
      <div className="flex justify-between items-center mb-4">
        <div>
          <h1 className="text-4xl font-bold text-cyan-400">ELFINXVIII AI LAB</h1>
          <p className="text-gray-400">FC26 Creator Command Center</p>
        </div>
        <div className="bg-[#111827] border border-cyan-500 px-4 py-2 rounded-xl">
          <p className="text-sm text-gray-400">Next Stream</p>
          <p className="text-cyan-300 font-bold">20:30 FUT Champions</p>
        </div>
      </div>

      <div className="mb-4 bg-[#111827] border border-cyan-700 rounded-2xl p-3 flex gap-3">
        <input
          value={command}
          onChange={(e) => setCommand(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendCommand()}
          className="flex-1 bg-[#0F172A] border border-cyan-900 rounded-xl px-4 py-3 text-sm outline-none text-cyan-100"
          placeholder="Dai una missione completa a ElfBoss..."
        />
        <button onClick={sendCommand} className="bg-cyan-500 text-black font-bold px-5 rounded-xl">INVIA</button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="bg-[#111827] rounded-2xl p-4 border border-cyan-900">
          <h2 className="text-xl font-bold mb-4 text-cyan-400">LIVE PIPELINE</h2>
          {stages.map((stage, index) => (
            <div key={stage} className="bg-[#1F2937] rounded-xl p-3 mb-3 border border-cyan-950">
              <p className="font-semibold">{stage}</p>
              <p className="text-sm text-gray-400">{index === 0 ? tasks.length : Math.max(1, 4 - index)} active tasks</p>
            </div>
          ))}

          <h2 className="text-lg font-bold mt-6 mb-3 text-cyan-400">NEXT ACTIONS</h2>
          {nextActions.slice(0, 4).map((action, i) => (
            <div key={`${action}-${i}`} className="text-xs bg-[#0F172A] border border-cyan-950 rounded-xl p-2 mb-2 text-white">
              {action}
            </div>
          ))}

          <h2 className="text-lg font-bold mt-6 mb-3 text-cyan-400">LIVE LOG</h2>
          <div className="max-h-52 overflow-hidden">
            {logs.slice(0, 8).map((item, i) => (
              <motion.div key={`${item}-${i}`} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="text-xs bg-[#0F172A] border border-cyan-950 rounded-xl p-2 mb-2 text-cyan-200">
                {item}
              </motion.div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-3 bg-[#0F172A] rounded-2xl p-6 border border-cyan-900 relative overflow-hidden">
          <div className="absolute inset-0 bg-[#5D8A61]" />
          <div className="absolute inset-0" style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.08) 1px, transparent 1px)`, backgroundSize: "24px 24px" }} />
          <div className="absolute inset-0 bg-gradient-to-b from-black/5 via-transparent to-black/20" />

          <div className="absolute top-0 left-0 w-full h-10 bg-[#C9B07A] border-b-4 border-[#9E8658]" />
          <div className="absolute top-0 left-0 w-8 h-full bg-[#C9B07A] border-r-4 border-[#9E8658]" />
          <div className="absolute top-0 right-0 w-8 h-full bg-[#C9B07A] border-l-4 border-[#9E8658]" />
          <div className="absolute bottom-0 left-0 w-full h-8 bg-[#C9B07A] border-t-4 border-[#9E8658]" />

          <div className="absolute top-4 left-40 w-32 h-10 bg-cyan-200 border-4 border-cyan-500 rounded-sm" />
          <div className="absolute top-4 left-[360px] w-32 h-10 bg-cyan-200 border-4 border-cyan-500 rounded-sm" />
          <div className="absolute top-4 right-40 w-32 h-10 bg-cyan-200 border-4 border-cyan-500 rounded-sm" />

          <AnimatePresence>
            {floating.map((item, i) => (
              <motion.div key={item} initial={{ opacity: 0, y: 20, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -20, scale: 0.9 }} transition={{ duration: 0.4 }} className="absolute right-6 z-30 bg-cyan-500/10 border border-cyan-400 text-cyan-200 px-4 py-2 rounded-xl text-xs shadow-[0_0_20px_#22d3ee]" style={{ top: `${24 + i * 48}px` }}>
                {item}
              </motion.div>
            ))}
          </AnimatePresence>

          <AnimatePresence>
            {selectedAgent && (
              <motion.div
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 20, scale: 0.95 }}
                className="absolute left-6 bottom-6 z-40 w-80 bg-[#050816]/95 border-2 border-cyan-400 rounded-2xl p-4 shadow-[0_0_25px_#22d3ee]"
              >
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <p className="text-cyan-300 font-bold">{selectedAgent.name}</p>
                    <p className="text-xs text-gray-400">{selectedAgent.role}</p>
                  </div>
                  <button onClick={() => setSelectedAgent(null)} className="text-cyan-300 text-xs">X</button>
                </div>

                <div className="bg-[#111827] border border-cyan-900 rounded-xl p-3 mb-3 max-h-32 overflow-y-auto">
                  <p className="text-xs text-gray-400 mb-1">Briefing agente</p>
                  <p className="text-sm text-white">{selectedAgent.quote}</p>
                </div>

                <p className="text-xs text-gray-400">Task corrente</p>
                <p className="text-xs text-cyan-200 mb-3">{selectedAgent.task}</p>

                <button
                  onClick={() => {
                    setCommand(`Dai una task specifica a ${selectedAgent.name} per FC26`);
                    addFloating(`${selectedAgent.name} selezionato`);
                  }}
                  className="w-full bg-cyan-500 text-black font-bold text-xs py-2 rounded-xl"
                >
                  ASSEGNA MISSIONE
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="relative z-10 w-full h-[700px]">
            <div className="absolute top-10 left-16 w-40 h-20 bg-[#A56A43] border-4 border-[#5C3521] rounded-md shadow-lg">
              <div className="absolute -top-6 left-12 w-16 h-10 bg-[#0B1225] border-4 border-cyan-500 rounded-sm" />
              <div className="absolute top-6 left-4 text-[10px] text-white font-bold">STREAM</div>
              <div className="absolute top-10 right-4 w-6 h-6 bg-black rounded-full border-2 border-cyan-300" />
            </div>

            <div className="absolute top-10 left-72 w-40 h-20 bg-[#A56A43] border-4 border-[#5C3521] rounded-md shadow-lg">
              <div className="absolute -top-6 left-10 w-20 h-10 bg-[#0B1225] border-4 border-cyan-500 rounded-sm" />
              <div className="absolute top-6 left-4 text-[10px] text-white font-bold">EDITING</div>
            </div>

            <div className="absolute top-10 left-[500px] w-40 h-20 bg-[#A56A43] border-4 border-[#5C3521] rounded-md shadow-lg">
              <div className="absolute -top-6 left-10 w-20 h-10 bg-[#0B1225] border-4 border-green-400 rounded-sm" />
              <div className="absolute top-6 left-4 text-[10px] text-white font-bold">ANALYTICS</div>
            </div>

            <div className="absolute top-40 right-14 w-48 h-28 bg-[#174A3A] border-4 border-[#5C3521] rounded-md shadow-lg">
              <div className="absolute top-3 left-3 right-3 bottom-3 border border-white/40">
                <div className="absolute top-1/2 left-0 right-0 border-t border-white/40" />
                <div className="absolute left-1/2 top-0 bottom-0 border-l border-white/40" />
                <div className="absolute top-4 left-8 w-2 h-2 bg-red-400 rounded-full" />
                <div className="absolute top-12 left-20 w-2 h-2 bg-blue-400 rounded-full" />
                <div className="absolute bottom-5 right-8 w-2 h-2 bg-yellow-400 rounded-full" />
              </div>
            </div>

            <div className="absolute bottom-24 left-16 w-56 h-32 bg-[#2F7D45] border-4 border-green-300 rounded-md shadow-lg">
              <div className="absolute inset-3 border-2 border-white/60 rounded-sm">
                <div className="absolute top-1/2 left-0 right-0 border-t-2 border-white/50" />
                <div className="absolute left-1/2 top-1/2 w-10 h-10 -translate-x-1/2 -translate-y-1/2 border-2 border-white/50 rounded-full" />
              </div>
            </div>

            <div className="absolute bottom-24 right-16 w-44 h-32 bg-[#1F2937] border-4 border-[#0B1225] rounded-md shadow-lg">
              <div className="absolute top-4 left-4 right-4 h-4 bg-black border border-cyan-400" />
              <div className="absolute top-10 left-4 right-4 h-4 bg-black border border-cyan-400" />
              <div className="absolute top-16 left-4 right-4 h-4 bg-black border border-cyan-400" />
              <div className="absolute bottom-4 left-4 w-3 h-3 bg-green-400 rounded-full animate-pulse" />
              <div className="absolute bottom-4 left-10 w-3 h-3 bg-cyan-400 rounded-full animate-pulse" />
            </div>

            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-[430px] bg-[#050816]/90 border border-cyan-500 rounded-2xl p-4 z-20 shadow-[0_0_35px_#0891b2]">
              <div className="flex justify-between items-center mb-2">
                <h3 className="text-cyan-300 font-bold text-sm">ELFBOSS CONTROL PANEL</h3>
                <span className="text-[10px] text-green-400">ONLINE 24/7</span>
              </div>
              <p className="text-[11px] text-gray-400 mb-1">Missione attiva</p>
              <p className="text-xs text-white mb-3 line-clamp-1">{mainMission}</p>
              <div className="w-full h-2 bg-[#111827] rounded-full overflow-hidden mb-3 border border-cyan-900">
                <motion.div className="h-full bg-cyan-400" animate={{ width: `${progress}%` }} transition={{ duration: 0.5 }} />
              </div>
              <div className="max-h-20 overflow-y-auto">
                <p className="text-[11px] text-cyan-200">{bossResponse}</p>
              </div>
            </div>

            {agents.map((agent, index) => (
              <motion.div
                key={agent.name}
                onClick={() => setSelectedAgent(agent)}
                animate={{
                  x: index % 2 === 0 ? [0, 40, -20, 30, 0] : [0, -30, 20, -10, 0],
                  y: index % 2 === 0 ? [0, -20, 30, -10, 0] : [0, 25, -15, 20, 0],
                }}
                transition={{ duration: 8 + index, repeat: Infinity }}
                className="absolute z-10 cursor-pointer"
                style={{
                  left: `${10 + (index % 3) * 30}%`,
                  top: `${14 + Math.floor(index / 3) * 28}%`,
                }}
              >
                <div className="flex flex-col items-center">
                  <PixelAgent agent={agent} />
                  <div className="mt-1 text-cyan-300 font-bold text-[10px]">{agent.name}</div>
                  <div className={`mt-1 text-[8px] px-2 py-1 rounded-full ${
                    agent.status === "Working" ? "bg-green-500/20 text-green-400" :
                    agent.status === "Thinking" ? "bg-yellow-500/20 text-yellow-400" :
                    agent.status === "Training" ? "bg-purple-500/20 text-purple-400" :
                    "bg-gray-500/20 text-gray-400"
                  }`}>
                    {agent.status}
                  </div>
                  <div className="mt-1 max-w-32 truncate text-[8px] text-cyan-200 bg-[#111827]/80 px-2 py-1 rounded-lg border border-cyan-900 whitespace-nowrap">
                    {agent.task}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 lg:grid-cols-7 gap-3">
        {weeklyPlan.map((day: any, i) => (
          <div key={`${day.day}-${i}`} className="bg-[#111827] border border-cyan-900 rounded-2xl p-3">
            <p className="text-cyan-400 font-bold mb-2">{day.day}</p>
            <p className="text-xs text-gray-400 mb-1">Content</p>
            <p className="text-xs text-white mb-3">{day.content}</p>
            <p className="text-xs text-gray-400 mb-1">Stream</p>
            <p className="text-xs text-cyan-200 mb-3">{day.stream}</p>
            <p className="text-xs text-gray-400 mb-1">Recording</p>
            <p className="text-xs text-white mb-3">{day.recording}</p>
            <p className="text-xs text-gray-400 mb-1">Goal</p>
            <p className="text-xs text-green-300">{day.goal}</p>
          </div>
        ))}
      </div>
    </main>
  );
}