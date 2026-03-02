import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { dayEvents, cantos, epicEvents } from "./gameData";

function shuffle<T>(array: T[]): T[] {
  return [...array].sort(() => Math.random() - 0.5);
}

export async function registerRoutes(httpServer: Server, app: Express): Promise<Server> {
  app.post(api.game.create.path, async (req, res) => {
    const { playerName } = req.body;
    const session = await storage.createGameSession({
      playerName: typeof playerName === 'object' ? playerName.playerName : playerName,
      health: 100,
      energy: 100,
      inspiration: 0,
      literaryGlory: 0,
      currentCanto: 1,
      phase: "day",
    });
    res.status(201).json(session);
  });

  app.get(api.game.get.path, async (req, res) => {
    const id = Number(req.params.id);
    const session = await storage.getGameSession(id);
    if (!session) return res.status(404).json({ message: "Sessão não encontrada" });

    const response: any = { ...session };
    if (session.phase === "day") {
      // Usar o evento correspondente ao canto atual
      const event = dayEvents.find(e => e.canto === session.currentCanto) || dayEvents[0];
      response.lastMessage = session.lastMessage || event.description;
      response.availableActions = event.actions;
    } else if (session.phase === "night") {
      const cantoData = (cantos as any)[session.currentCanto];
      if (cantoData) {
        response.writingOptions = cantoData.options.map((text: string, idx: number) => ({ id: idx, text }));
        response.lastMessage = session.lastMessage || `A Noite cai. É hora de compor o Canto ${session.currentCanto}.`;
      } else {
        response.lastMessage = session.lastMessage || "A noite está silenciosa...";
        response.writingOptions = [];
      }
    } else if (session.phase === "epic") {
      response.combatState = epicEvents[0];
      response.lastMessage = session.lastMessage || "Um desafio épico surge nos mares!";
    }
    res.json(response);
  });

  app.post(api.game.write.path, async (req, res) => {
    const id = Number(req.params.id);
    const session = await storage.getGameSession(id);
    if (!session) return res.status(404).json({ message: "Sessão não encontrada" });

    const cantoData = (cantos as any)[session.currentCanto];
    const isCorrect = req.body.selectedOptionText === cantoData.correct;

    let nextPhase = isCorrect ? "epic" : "night";
    let message = isCorrect 
      ? "As musas sorriem! O Canto ganha vida. O sol nasce para um novo desafio." 
      : (session.hasConsultedBook ? "Erraste, mas o Livro do Destino amorteceu o golpe. (-5 Energia)" : "Mancha de Tinta! A frustração consome-te. (-15 Energia)");
    
    const penalty = session.hasConsultedBook ? 5 : 15;
    let energy = isCorrect ? session.energy : Math.max(0, session.energy - penalty);

    if (energy <= 0 && !isCorrect) {
      energy = 30; // Camões acorda exausto
      nextPhase = "day";
      message = "Exaustão absoluta! Camões desmaia sobre os pergaminhos e acorda com o sol de Goa.";
    }

    // Se estiver correto, avança para o próximo canto e volta para o dia (removendo épico)
    const currentCanto = isCorrect ? session.currentCanto + 1 : session.currentCanto;
    const isGameOver = currentCanto > 10;
    const phase = isCorrect ? "day" : nextPhase;

    await storage.updateGameSession(id, { 
      energy, 
      currentCanto,
      phase: (phase as "day" | "night" | "epic"), 
      isGameOver,
      lastMessage: message,
      hasConsultedBook: false // Reset para o próximo Canto
    });
    res.json({ correct: isCorrect });
  });

  app.post("/api/game/:id/consult-book", async (req, res) => {
    const id = Number(req.params.id);
    const session = await storage.getGameSession(id);
    if (!session) return res.status(404).json({ message: "Sessão não encontrada" });

    if (session.energy < 10) {
      return res.status(400).json({ message: "Energia insuficiente para consultar o Livro do Destino." });
    }

    const cantoData = (cantos as any)[session.currentCanto];
    await storage.updateGameSession(id, {
      energy: session.energy - 10,
      hasConsultedBook: true,
      lastMessage: `O Livro revela: "${cantoData.hint || 'Procura a verdade nos versos...'}"`
    });
    res.json({ success: true, hint: cantoData.hint });
  });

  app.post(api.game.action.path, async (req, res) => {
    const id = Number(req.params.id);
    const { actionId } = req.body;
    const session = await storage.getGameSession(id);
    if (!session) return res.status(404).json({ message: "Sessão não encontrada" });

    let effect: any = null;
    const event = dayEvents.find(e => e.canto === session.currentCanto) || dayEvents[0];
    const action = event.actions.find(a => a.id === actionId);
    if (action) { effect = action.effect; }

    // Ao mudar para a noite, resetamos o lastMessage para garantir que o server gere a mensagem correta na próxima requisição
    await storage.updateGameSession(id, { 
      phase: "night", 
      energy: Math.max(0, session.energy + (effect?.energy || 0)),
      health: Math.max(0, session.health + (effect?.health || 0)),
      inspiration: session.inspiration + (effect?.inspiration || 0),
      literaryGlory: session.literaryGlory + (effect?.glory || 0),
      lastMessage: effect?.description // Esta mensagem será mostrada no próximo GET como session.lastMessage
    });
    res.json({ success: true });
  });

  app.post(api.game.combat.path, async (req, res) => {
    const id = Number(req.params.id);
    const session = await storage.getGameSession(id);
    if (!session) return res.status(404).json({ message: "Sessão não encontrada" });

    const nextCanto = session.currentCanto + 1;
    await storage.updateGameSession(id, { 
      currentCanto: nextCanto, 
      phase: "day", 
      isGameOver: nextCanto > 10,
      literaryGlory: session.literaryGlory + 50,
      lastMessage: "Vitória nos mares! A viagem continua."
    });
    res.json({ success: true });
  });

  return httpServer;
}