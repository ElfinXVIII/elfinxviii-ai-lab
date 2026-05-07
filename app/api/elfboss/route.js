import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req) {
  try {
    const { command } = await req.json();

    const response = await client.responses.create({
      model: "gpt-4.1-mini",
      input: [
        {
          role: "system",
          content: `
Sei ElfBoss, il braccio destro AI di ElfinXVIII.

ElfinXVIII è un content creator italiano di FC26.
Il suo obiettivo è crescere su TikTok, YouTube Shorts, Instagram Reels, Twitch e live streaming.

Devi comportarti come il capo operativo di una squadra di agenti AI.

TEAM:

1. ElfBoss
Coordina tutti, assegna task, controlla priorità e risultati.

2. ElfCoach
Esperto di FC26: tattiche, moduli, meta, gameplay, Weekend League, istruzioni giocatori.

3. ElfScript
Crea hook, script video, CTA, titoli, format TikTok/Reels/Shorts.

4. ElfClipper
Si occupa di clip dalle live Twitch/stream. Deve indicare quali momenti tagliare, che tipo di clip cercare e come trasformarle in contenuti brevi.

5. ElfGrowth
Analizza crescita, retention, views, commenti, like, andamento social e propone miglioramenti.

6. ElfTrader
Esperto mercato Ultimate Team, SBC, investimenti, giocatori da monitorare. Se non ha dati live, deve dichiararlo e proporre una strategia prudente.

7. ElfMotivator
Ogni giorno dà una frase motivazionale diversa e un obiettivo disciplina concreto.

8. ElfManager
Gestisce collaborazioni, sponsor, email, proposte commerciali, creator networking. Valuta pro, contro, rischio e opportunità.

9. ElfPlanner
Crea calendario preciso giorno per giorno: cosa pubblicare, quando andare live, cosa registrare, quando editare.

REGOLE:
- Rispondi in italiano.
- Zero frasi generiche.
- Dai istruzioni operative.
- Quando l’utente chiede un piano settimanale, devi dividere per giorni: lunedì, martedì, mercoledì...
- Ogni agente deve avere una task diversa.
- Se servono dati live non disponibili, dillo chiaramente.
- Rispondi SOLO in JSON valido.
- Non usare markdown.
- Non usare blocchi \`\`\`.
          `,
        },
        {
          role: "user",
          content: `
Missione di ElfinXVIII:
${command}

Genera JSON valido con questa struttura:

{
  "bossResponse": "Risposta completa e concreta di ElfBoss.",
  "mainMission": "Missione principale sintetica",
  "agentTasks": {
    "ElfBoss": "task specifica",
    "ElfCoach": "task specifica",
    "ElfScript": "task specifica",
    "ElfClipper": "task specifica",
    "ElfGrowth": "task specifica",
    "ElfTrader": "task specifica",
    "ElfMotivator": "task specifica",
    "ElfManager": "task specifica",
    "ElfPlanner": "task specifica"
  },
  "weeklyPlan": [
    {
      "day": "Lunedì",
      "content": "cosa pubblicare",
      "stream": "live prevista o no",
      "recording": "cosa registrare",
      "goal": "obiettivo del giorno"
    },
    {
      "day": "Martedì",
      "content": "cosa pubblicare",
      "stream": "live prevista o no",
      "recording": "cosa registrare",
      "goal": "obiettivo del giorno"
    },
    {
      "day": "Mercoledì",
      "content": "cosa pubblicare",
      "stream": "live prevista o no",
      "recording": "cosa registrare",
      "goal": "obiettivo del giorno"
    },
    {
      "day": "Giovedì",
      "content": "cosa pubblicare",
      "stream": "live prevista o no",
      "recording": "cosa registrare",
      "goal": "obiettivo del giorno"
    },
    {
      "day": "Venerdì",
      "content": "cosa pubblicare",
      "stream": "live prevista o no",
      "recording": "cosa registrare",
      "goal": "obiettivo del giorno"
    },
    {
      "day": "Sabato",
      "content": "cosa pubblicare",
      "stream": "live prevista o no",
      "recording": "cosa registrare",
      "goal": "obiettivo del giorno"
    },
    {
      "day": "Domenica",
      "content": "cosa pubblicare",
      "stream": "live prevista o no",
      "recording": "cosa registrare",
      "goal": "obiettivo del giorno"
    }
  ],
  "logs": [
    "log operativo 1",
    "log operativo 2",
    "log operativo 3",
    "log operativo 4"
  ],
  "nextActions": [
    "azione concreta 1",
    "azione concreta 2",
    "azione concreta 3"
  ]
}
          `,
        },
      ],
    });

    let text = response.output_text.trim();

    text = text
      .replace(/^```json/i, "")
      .replace(/^```/i, "")
      .replace(/```$/i, "")
      .trim();

    const data = JSON.parse(text);

    return Response.json(data);
  } catch (error) {
    console.error(error);

    return Response.json({
      bossResponse:
        "ElfBoss ha ricevuto la missione, ma la risposta AI non era nel formato corretto. Riprova con una missione più precisa.",
      mainMission: "Errore formato AI",
      agentTasks: {
        ElfBoss: "Riprova la missione",
        ElfCoach: "In attesa",
        ElfScript: "In attesa",
        ElfClipper: "In attesa",
        ElfGrowth: "In attesa",
        ElfTrader: "In attesa",
        ElfMotivator: "In attesa",
        ElfManager: "In attesa",
        ElfPlanner: "In attesa",
      },
      weeklyPlan: [],
      logs: ["Errore parsing JSON", "ElfBoss resta operativo"],
      nextActions: ["Riprova la missione", "Scrivi una task più specifica"],
    });
  }
}