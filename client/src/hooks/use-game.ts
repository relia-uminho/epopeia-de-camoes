import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";

export const gameQueryKey = (id: number | null) => [api.game.get.path, id];

export type GameState = {
  id: number;
  playerName: string;
  health: number;
  energy: number;
  inspiration: number;
  literaryGlory: number;
  currentCanto: number;
  phase: "day" | "night" | "epic";
  isGameOver: boolean;
  lastMessage: string | null;
  hasConsultedBook: boolean;
  availableActions?: any[];
  writingOptions?: any[];
  combatState?: any;
};

export function useStartGame() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (playerName: string) => {
      const res = await fetch(api.game.create.path, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ playerName }),
      });
      return res.json() as Promise<GameState>;
    },
    onSuccess: (data) => {
      queryClient.setQueryData([api.game.get.path, data.id], data);
    },
  });
}

export function useGame(id: number | null) {
  return useQuery({
    queryKey: gameQueryKey(id),
    queryFn: async () => {
      if (!id) return null;
      const url = buildUrl(api.game.get.path, { id });
      const res = await fetch(url);
      return await res.json() as GameState;
    },
    enabled: !!id,
    refetchOnWindowFocus: true, // Garante atualização ao voltar à aba
  });
}

export function useGameAction() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ gameId, actionId }: { gameId: number, actionId: string }) => {
      const res = await fetch(buildUrl(api.game.action.path, { id: gameId }), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ actionId }),
      });
      return res.json();
    },
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({ queryKey: gameQueryKey(variables.gameId) });
    },
  });
}

export function useWritingAction() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ gameId, selectedOptionText }: { gameId: number, selectedOptionText: string }) => {
      const res = await fetch(buildUrl(api.game.write.path, { id: gameId }), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ selectedOptionText }),
      });
      return res.json();
    },
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({ queryKey: gameQueryKey(variables.gameId) });
    },
  });
}

export function useCombatAction() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ gameId, actionType }: { gameId: number, actionType: string }) => {
      const res = await fetch(buildUrl(api.game.combat.path, { id: gameId }), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ actionType }),
      });
      return res.json();
    },
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({ queryKey: gameQueryKey(variables.gameId) });
    },
  });
}