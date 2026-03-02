import { useState } from "react";
import { useLocation } from "wouter";
import { useStartGame } from "@/hooks/use-game";
import { ActionButton } from "@/components/ActionButton";
import { Scroll, Compass, Feather, HelpCircle, HelpCircle as HelpIcon } from "lucide-react";

const QuestionMark = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-12 h-12">
    <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
    <line x1="12" y1="17" x2="12.01" y2="17" />
  </svg>
);
import { useToast } from "@/hooks/use-toast";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";

export default function Home() {
  const [playerName, setPlayerName] = useState("");
  const [, setLocation] = useLocation();
  const { mutate: startGame, isPending } = useStartGame();
  const { toast } = useToast();
  const [showInstructions, setShowInstructions] = useState(false);

  const handleStart = (e: React.FormEvent) => {
    e.preventDefault();
    if (!playerName.trim()) {
      toast({ title: "Nome Necessário", description: "Até um herói esquecido precisa de um nome.", variant: "destructive" });
      return;
    }

    startGame(playerName, {
      onSuccess: (game) => {
        setLocation(`/game/${game.id}`);
      },
      onError: () => {
        toast({ title: "Erro", description: "Falha ao iniciar a crónica. Tenta novamente.", variant: "destructive" });
      }
    });
  };

  return (
    <div className="min-h-screen bg-[#F4F1E8] text-foreground flex flex-col relative overflow-hidden">
      
      <button 
        onClick={() => setShowInstructions(true)}
        className="fixed bottom-10 left-10 bg-amber-700 text-white w-16 h-16 rounded-full shadow-[0_5px_15px_rgba(0,0,0,0.4)] hover:scale-125 transition-transform border-2 border-amber-900 z-50 flex items-center justify-center"
      >
        <QuestionMark />
      </button>

      {/* Modal de Instruções */}
      <AnimatePresence>
        {showInstructions && (
          <div className="fixed inset-0 bg-black/80 z-[100] flex items-center justify-center p-6 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-[#F4F1E8] p-8 rounded-lg border-8 border-double border-amber-900 max-w-2xl w-full shadow-2xl relative text-stone-900"
            >
              <h2 className="text-3xl font-display font-bold text-amber-900 mb-6 flex items-center gap-3">
                <HelpCircle className="w-8 h-8" /> Como Navegar nesta Epopeia
              </h2>
              <div className="space-y-4 font-serif text-lg text-stone-800">
                <p><strong>1. O Ciclo do Poeta:</strong> O jogo divide-se em 10 Cantos. Cada Canto tem uma fase de <strong>DIA</strong> e uma de <strong>NOITE</strong>.</p>
                <p><strong>2. O DIA (Ação):</strong> Enfrentarás os perigos reais narrados na obra. As tuas escolhas afetam a tua Saúde, Energia e Glória.</p>
                <p><strong>3. A NOITE (Escrita):</strong> Deves organizar os versos d'Os Lusíadas na ordem correta. Acertar permite avançar para o próximo Canto.</p>
                <p><strong>4. O Oráculo:</strong> No canto inferior direito, podes consultar o Livro do Destino para obter pistas ou ler a obra original.</p>
                <p><strong>5. Recursos:</strong> Mantém a Saúde e Energia acima de zero para sobreviver à viagem até à Índia.</p>
              </div>
              <Button 
                onClick={() => setShowInstructions(false)}
                className="mt-8 w-full bg-amber-900 text-white py-6 text-xl hover:bg-black"
              >
                Entendido, Mestre
              </Button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      
      {/* Background Texture Overlay */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03]" 
        style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")` }} 
      />

      <main className="flex-1 flex flex-col items-center justify-center p-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-xl w-full text-center"
        >
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center shadow-xl border-4 border-double border-white/20 shrink-0">
              <Compass className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-3xl md:text-5xl font-display font-black text-primary tracking-tight leading-none text-left">
              A Epopeia <br/> dos Mares
            </h1>
          </div>
          
          <div className="h-1 w-24 bg-accent mx-auto mb-4"></div>
          
          <p className="font-narrative text-base md:text-lg text-stone-600 mb-6 leading-relaxed">
            Embarca numa odisseia literária inspirada n'Os Lusíadas. Sobrevive às tempestades, enfrenta os monstros e escreve a tua própria lenda.
          </p>

          <form onSubmit={handleStart} className="flex flex-col gap-4 bg-white/60 p-6 rounded-lg parchment-border shadow-lg backdrop-blur-sm">
            <div className="space-y-1 text-left">
              <label htmlFor="name" className="font-display font-bold text-xs uppercase tracking-wider text-primary ml-1">
                Dá um nome ao teu Navegador
              </label>
              <div className="relative">
                <Feather className="absolute left-3 top-1/2 -translate-y-1/2 text-primary/40 w-4 h-4" />
                <input
                  id="name"
                  type="text"
                  value={playerName}
                  onChange={(e) => setPlayerName(e.target.value)}
                  placeholder="Vasco da Gama"
                  className="w-full pl-10 pr-4 py-3 bg-[#F9F7F1] border-2 border-primary/20 rounded focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary font-narrative text-base transition-colors placeholder:text-stone-400"
                  autoComplete="off"
                />
              </div>
            </div>

            <ActionButton 
              type="submit" 
              isLoading={isPending} 
              className="w-full py-3 text-base"
            >
              <Scroll className="w-4 h-4" /> Iniciar a Viagem
            </ActionButton>
          </form>
          
          <p className="mt-8 text-sm text-stone-500 font-serif italic">
            "Navega pelo mar das palavras para encontrar a glória."
          </p>
        </motion.div>
      </main>
      
      <footer className="py-6 text-center text-stone-400 text-xs uppercase tracking-widest">
        Inspirado por Luís de Camões
      </footer>
    </div>
  );
}
