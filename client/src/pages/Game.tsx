import { useState, useEffect } from "react";
import { useRoute } from "wouter";
import { useGame, useGameAction, useWritingAction, useCombatAction, gameQueryKey } from "@/hooks/use-game";
import { queryClient } from "@/lib/queryClient";
import { StatDisplay } from "@/components/StatDisplay";
import { NarrativeCard } from "@/components/NarrativeCard";
import { ActionButton } from "@/components/ActionButton";
import { Button } from "@/components/ui/button";
import { Scroll, BookOpen, History, Sword, Zap, Heart, HelpCircle, HelpCircle as HelpIcon } from "lucide-react";

const QuestionMark = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-12 h-12">
    <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
    <line x1="12" y1="17" x2="12.01" y2="17" />
  </svg>
);
import { motion, AnimatePresence } from "framer-motion";

export default function Game() {
  const [, params] = useRoute("/game/:id");
  const gameId = params?.id ? parseInt(params.id) : null;
  const { data: game, isLoading, refetch } = useGame(gameId);

  // Fallback para quando o lastMessage é nulo no início do jogo ou transição
  const displayMessage = game?.lastMessage || (game?.phase === 'day' ? "O sol nasce sobre Goa. Que destino aguarda Camões hoje?" : "As estrelas observam o teu manuscrito.");

  const [selectedCantoToRead, setSelectedCantoToRead] = useState<number | null>(null);

  const { mutate: performAction } = useGameAction();
  const { mutate: writeVerse } = useWritingAction();
  const { mutate: performCombat } = useCombatAction();

  const [showLib, setShowLib] = useState(false);
  const [readingMode, setReadingMode] = useState(false);
  const [showInstructions, setShowInstructions] = useState(false);
  const [selectedText, setSelectedText] = useState<string | null>(null);

  // Reset selected text when canto or phase changes
  useEffect(() => {
    setSelectedText(null);
  }, [game?.currentCanto, game?.phase]);

  // Log de debug para as opções
  useEffect(() => {
    if (game?.phase === 'night') {
      console.log("Night Phase Options:", game.writingOptions);
    }
  }, [game?.phase, game?.writingOptions]);

  const consultBook = async () => {
    if (!game || game.energy < 10) return;
    try {
      const res = await fetch(`/api/game/${game.id}/consult-book`, { method: "POST" });
      if (res.ok) {
        queryClient.invalidateQueries({ queryKey: gameQueryKey(game.id) });
      }
    } catch (err) {
      console.error("Erro ao consultar o livro:", err);
    }
  };

  if (isLoading || !game) return <div className="p-10 text-center font-display">Sincronizando com o Tejo...</div>;

  const handleWriting = () => {
    if (!selectedText) return;
    writeVerse({ gameId: game.id, selectedOptionText: selectedText });
  };

  return (
    <div className={`min-h-screen p-4 md:p-8 flex flex-col gap-6 transition-all duration-700 
      ${game.phase === 'day' ? 'bg-[#F4F1E8]' : game.phase === 'night' ? 'bg-[#1a2634] text-white' : 'bg-[#2a1b15] text-orange-50'}`}>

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

      <header className="max-w-5xl mx-auto w-full">
        <div className="flex justify-between items-end mb-6">
          <div>
            <h1 className="text-3xl font-display font-bold">Canto {game.currentCanto}</h1>
            <p className="text-sm opacity-70 flex items-center gap-2"><History className="w-4 h-4" /> A Viagem de {typeof game.playerName === 'string' ? game.playerName : (game.playerName as any).playerName}</p>
          </div>
          <div className={`px-4 py-1 rounded-full text-xs font-bold uppercase border shadow-sm ${game.phase === 'day' ? 'bg-yellow-100 border-yellow-600 text-yellow-800' : 'bg-blue-900 border-blue-400 text-blue-100'}`}>
            Fase: {game.phase === 'day' ? 'DIA' : game.phase === 'night' ? 'NOITE' : 'ÉPICO'}
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <StatDisplay label="Saúde" value={game.health} icon="health" color={game.phase === 'night' ? "bg-red-500" : "bg-red-600"} />
          <StatDisplay label="Energia" value={game.energy} icon="energy" color={game.phase === 'night' ? "bg-amber-400" : "bg-amber-500"} />
          <StatDisplay label="Inspiração" value={game.inspiration} icon="inspiration" color={game.phase === 'night' ? "bg-yellow-300" : "bg-yellow-400"} />
          <StatDisplay label="Glória" value={game.literaryGlory} icon="glory" color={game.phase === 'night' ? "bg-purple-400" : "bg-purple-600"} />
        </div>
      </header>

      <main className="max-w-3xl mx-auto w-full flex-1 space-y-8">
        <AnimatePresence mode="wait">
          <motion.div key={displayMessage} initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }}>
            <NarrativeCard variant={game.phase} title={game.phase === 'night' ? "A Musa Sussurra" : "Crónica dos Mares"}>
              <p className={displayMessage.includes("Mancha") ? "text-red-400 font-bold text-xl animate-pulse" : "text-lg italic"}>
                {displayMessage}
              </p>
            </NarrativeCard>
          </motion.div>
        </AnimatePresence>

        {/* DIA */}
        {game.phase === 'day' && game.availableActions && game.availableActions.length > 0 && (
          <div className="grid md:grid-cols-2 gap-4">
            {game.availableActions.map((a: any) => (
              <button key={a.id} onClick={() => performAction({ gameId: game.id, actionId: a.id })}
                className="p-6 text-left bg-[#E8DCC4] text-amber-950 border-b-4 border-r-4 border-amber-800/30 hover:border-amber-700 hover:bg-[#DFCDB0] transition-all shadow-md group rounded">
                <div className="font-bold text-lg mb-1 group-hover:text-amber-900">{a.label}</div>
                <div className="text-sm opacity-70 italic font-serif">{a.description}</div>
              </button>
            ))}
          </div>
        )}

        {game.phase === 'day' && (!game.availableActions || game.availableActions.length === 0) && (
          <div className="flex justify-center py-12">
            <button 
              onClick={() => refetch()} 
              className="w-full max-w-lg p-10 text-center bg-amber-700 text-white border-b-4 border-r-4 border-amber-900 hover:bg-amber-800 transition-all shadow-xl rounded group active:scale-95"
            >
              <div className="font-bold text-2xl group-hover:scale-105 transition-transform">Observar os arredores</div>
            </button>
          </div>
        )}

        {/* NOITE */}
        {game.phase === 'night' && game.writingOptions && game.writingOptions.length > 0 && (
          <div className="space-y-6">
            <div className="grid gap-3">
              {game.writingOptions.map((o: any) => (
                <button key={o.id} onClick={() => setSelectedText(o.text)}
                  className={`p-5 text-left border-2 rounded-lg italic transition-all shadow-inner min-h-[80px] ${selectedText === o.text ? "bg-amber-100 border-amber-900 text-amber-950 scale-[1.02] shadow-lg" : "bg-slate-800/40 border-slate-700 text-slate-300 hover:bg-slate-800/60 hover:border-slate-500"}`}>
                  "{o.text}"
                </button>
              ))}
            </div>
            <ActionButton onClick={handleWriting} disabled={!selectedText} className="w-full py-6 text-xl bg-amber-700 hover:bg-amber-800 border-amber-900 text-white shadow-lg font-bold" variant="primary">
              Inscrever para a Eternidade
            </ActionButton>
          </div>
        )}

        {game.phase === 'night' && (!game.writingOptions || game.writingOptions.length === 0) && (
          <div className="text-center p-10 bg-black/20 rounded-lg border border-amber-900/30">
            <p className="italic opacity-70">Não há versos para compor neste momento...</p>
            <Button onClick={() => refetch()} className="mt-4">Procurar Inspiração</Button>
          </div>
        )}

      </main>

      <button onClick={() => setShowLib(true)} className="fixed bottom-10 right-10 bg-amber-700 text-white w-16 h-16 rounded-full shadow-[0_5px_15px_rgba(0,0,0,0.4)] hover:scale-125 transition-transform border-2 border-amber-900 flex items-center justify-center"
      >
        <BookOpen className="w-8 h-8" />
      </button>

      {showLib && (
        <div className="fixed inset-0 bg-black/90 z-[100] p-6 flex items-center justify-center backdrop-blur-sm">
          <div className="bg-[#F4F1E8] text-stone-900 max-w-xl w-full p-10 rounded border-[12px] border-double border-amber-900 shadow-2xl relative">
            <h2 className="text-3xl font-display font-bold mb-6 text-amber-900">O Livro do Destino</h2>
            
            {!readingMode ? (
              <div className="space-y-6">
                <div className="grid gap-4">
                  <button 
                    onClick={consultBook}
                    disabled={game.energy < 10 || game.hasConsultedBook}
                    className="p-6 text-left border-2 border-amber-200 rounded-lg hover:bg-amber-50 transition-all group disabled:opacity-50"
                  >
                    <div className="font-bold text-amber-900 flex items-center gap-2">
                      <Zap className="w-5 h-5 text-amber-600" />
                      Pedir Auxílio Divino (10 Energia)
                    </div>
                    <p className="text-sm text-stone-600 italic">Recebe uma pista sobre o Canto atual e reduz penalidade de erro.</p>
                  </button>

                  <button 
                    onClick={() => setReadingMode(true)}
                    className="p-6 text-left border-2 border-amber-200 rounded-lg hover:bg-amber-50 transition-all group"
                  >
                    <div className="font-bold text-amber-900 flex items-center gap-2">
                      <BookOpen className="w-5 h-5 text-amber-600" />
                      Mergulhar na Obra Imortal
                    </div>
                    <p className="text-sm text-stone-600 italic">Lê os cantos d'Os Lusíadas para compreender a ordem dos eventos.</p>
                  </button>
                </div>

                <div className="pt-4 border-t border-amber-200">
                  <p className="text-xs font-bold text-amber-900 uppercase tracking-widest mb-3">Saltar para Canto:</p>
                  <div className="grid grid-cols-5 gap-2">
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                      <button
                        key={num}
                        onClick={() => {
                          setReadingMode(true);
                          setTimeout(() => {
                            const el = document.getElementById(`canto-${num}`);
                            if (el) el.scrollIntoView({ behavior: 'smooth' });
                          }, 100);
                        }}
                        className="py-2 text-sm font-bold bg-amber-100 text-amber-900 rounded border border-amber-200 hover:bg-amber-900 hover:text-white transition-colors"
                      >
                        {num}
                      </button>
                    ))}
                  </div>
                </div>

                {game.hasConsultedBook && (
                  <div className="p-4 bg-amber-100 border border-amber-300 rounded text-amber-900 font-bold animate-pulse">
                    Revelação: {game.lastMessage?.includes("revela:") ? game.lastMessage.split("revela:")[1] : "A sabedoria já foi concedida."}
                  </div>
                )}
              </div>
            ) : (
              <div className="space-y-4 max-h-[60vh] flex flex-col">
                {!selectedCantoToRead ? (
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 p-4 bg-amber-50/50 rounded-lg border border-amber-900/10">
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                      <button
                        key={num}
                        onClick={() => {
                          setSelectedCantoToRead(num);
                          setTimeout(() => {
                            const element = document.getElementById(`canto-${num}`);
                            element?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                          }, 100);
                        }}
                        className="py-4 px-2 bg-amber-700 text-white rounded-md font-display font-bold hover:bg-amber-800 transition-all text-sm shadow-[0_4px_0_rgb(120,53,15)] active:translate-y-[2px] active:shadow-none flex flex-col items-center justify-center gap-1"
                      >
                        <span className="text-[10px] uppercase opacity-80 leading-none">Canto</span>
                        <span className="text-xl leading-none">{num}</span>
                      </button>
                    ))}
                    <button
                      onClick={() => setSelectedCantoToRead(1)}
                      className="col-span-full mt-4 py-4 bg-amber-900 text-white rounded-md font-display font-bold hover:bg-black transition-all text-sm uppercase tracking-widest shadow-lg active:scale-95"
                    >
                      Ler do Início
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="flex-1 overflow-y-auto pr-4 scrollbar-thin scrollbar-thumb-amber-900 scrollbar-track-transparent">
                      <div className="prose prose-stone max-w-none">
                        <div className="space-y-12 pb-8">
                          {/* CANTO I */}
                          <section id="canto-1" className="space-y-6 scroll-mt-4">
                            <h3 className="text-2xl text-amber-900 font-display font-bold border-b-2 border-amber-900/20 pb-2">Canto I</h3>
                            <div className="space-y-4 text-sm italic font-serif leading-relaxed text-stone-800">
                              <p>
                                As armas e os barões assinalados,<br/>
                                Que da ocidental praia Lusitana,<br/>
                                Por mares nunca de antes navegados,<br/>
                                Passaram ainda além da Taprobana,<br/>
                                Em perigos e guerras esforçados,<br/>
                                Mais do que prometia a força humana,<br/>
                                E entre gente remota edificaram<br/>
                                Novo Reino, que tanto sublimaram;
                              </p>
                              <p>
                                E também as memórias gloriosas<br/>
                                Daqueles Reis, que foram dilatando<br/>
                                A Fé, o Império, e as terras viciosas<br/>
                                De África e de Ásia andaram devastando;<br/>
                                E aqueles, que por obras valerosas<br/>
                                Se vão da lei da morte libertando;<br/>
                                Cantando espalharei por toda parte,<br/>
                                Se a tanto me ajudar o engenho e arte.
                              </p>
                              <p>
                                Cessem do sábio Grego e do Troiano<br/>
                                As navegações grandes que fizeram;<br/>
                                Cale-se de Alexandre e de Trajano<br/>
                                A fama das vitórias que tiveram;<br/>
                                Que eu canto o peito ilustre Lusitano,<br/>
                                A quem Neptuno e Marte obedeceram:<br/>
                                Cesse tudo o que a Musa antiga canta,<br/>
                                Que outro valor mais alto se alevanta.
                              </p>
                            </div>
                            <div className="bg-amber-50 p-6 rounded-lg border-l-4 border-amber-900">
                              <h4 className="text-amber-900 font-display font-bold text-sm uppercase tracking-wider mb-2">Resumo do Canto I</h4>
                              <p className="text-sm text-stone-700 leading-relaxed italic">
                                O poema inicia-se com a proposição do tema: a celebração dos heróis portugueses e da sua expansão marítima e guerreira. Segue-se a invocação às ninfas do Tejo (Tágides) e a dedicação ao Rei D. Sebastião. A narrativa começa com a frota de Vasco da Gama no Oceano Índico. No Olimpo, os deuses reúnem-se em concílio: Baco opõe-se aos portugueses, temendo perder o seu domínio no Oriente, enquanto Vénus e Marte os defendem. Os navegadores chegam à ilha de Moçambique e a Mombaça, onde sofrem ciladas armadas pelos mouros instigados por Baco.
                              </p>
                            </div>
                          </section>

                          {/* CANTO II */}
                          <section id="canto-2" className="space-y-6 scroll-mt-4">
                            <h3 className="text-2xl text-amber-900 font-display font-bold border-b-2 border-amber-900/20 pb-2">Canto II</h3>
                            <div className="space-y-4 text-sm italic font-serif leading-relaxed text-stone-800">
                              <p>
                                Já neste tempo o lúcido Planeta,<br/>
                                Que a terceira morada vai regendo,<br/>
                                O curso costumado tinha meta,<br/>
                                As sete irmãs no céu resplandecendo;<br/>
                                Onde a frota se via quase meta<br/>
                                Pelo que Baco tinha ali tecendo,<br/>
                                Se a deusa que em Citéria é celebrada<br/>
                                Não fora em seu auxílio despertada.
                              </p>
                              <p>
                                Vénus, que pelos Lusos tinha amor,<br/>
                                Pela feição que neles via tanto,<br/>
                                Daquele antigo e célebre valor<br/>
                                Que aos Romanos deu glória e o mundo espanto,<br/>
                                Vendo o perigo em que anda o seu favor,<br/>
                                Determina de dar-lhes novo encanto,<br/>
                                E do Padre Supremo, com piedade,<br/>
                                Alcança para os seus a liberdade.
                              </p>
                            </div>
                            <div className="bg-amber-50 p-6 rounded-lg border-l-4 border-amber-900">
                              <h4 className="text-amber-900 font-display font-bold text-sm uppercase tracking-wider mb-2">Resumo do Canto II</h4>
                              <p className="text-sm text-stone-700 leading-relaxed italic">
                                A armada chega a Mombaça. Baco, disfarçado de cristão, prepara uma armadilha, mas Vénus, auxiliada pelas Nereidas, impede os navios de entrar no porto. Vasco da Gama compreende o perigo e a frota segue para Melinde. Júpiter profetiza a glória futura dos portugueses. Em Melinde, o Rei recebe os navegadores com grande hospitalidade e pede a Vasco da Gama que narre a história de Portugal e a sua viagem.
                              </p>
                            </div>
                          </section>

                          {/* CANTO III */}
                          <section id="canto-3" className="space-y-6 scroll-mt-4">
                            <h3 className="text-2xl text-amber-900 font-display font-bold border-b-2 border-amber-900/20 pb-2">Canto III</h3>
                            <div className="space-y-4 text-sm italic font-serif leading-relaxed text-stone-800">
                              <p>
                                Agora tu, Calíope, me ensina<br/>
                                O que de Vasco o Rei saber desejava,<br/>
                                Enquanto a frota, em praia peregrina,<br/>
                                As âncoras no fundo segurava;<br/>
                                Que de Melinde a gente mui fina<br/>
                                De ouvir as suas obras não cansava,<br/>
                                E o Gama, com prudência e mui cuidado,<br/>
                                Contava o que em seu peito estava guardado.
                              </p>
                            </div>
                            <div className="bg-amber-50 p-6 rounded-lg border-l-4 border-amber-900">
                              <h4 className="text-amber-900 font-display font-bold text-sm uppercase tracking-wider mb-2">Resumo do Canto III</h4>
                              <p className="text-sm text-stone-700 leading-relaxed italic">
                                Vasco da Gama inicia a sua narrativa ao Rei de Melinde. Começa pela descrição geográfica da Europa e de Portugal. Conta a história da dinastia portuguesa, desde o Conde D. Henrique até ao Rei D. Fernando. Destaca-se o trágico e célebre episódio de Inês de Castro, "aquela que depois de morta foi rainha", simbolizando o sacrifício do amor perante as razões de Estado.
                              </p>
                            </div>
                          </section>

                          {/* CANTO IV */}
                          <section id="canto-4" className="space-y-6 scroll-mt-4">
                            <h3 className="text-2xl text-amber-900 font-display font-bold border-b-2 border-amber-900/20 pb-2">Canto IV</h3>
                            <div className="space-y-4 text-sm italic font-serif leading-relaxed text-stone-800">
                              <p>
                                Depois que o Rei de Melinde houve ouvido<br/>
                                O que de Vasco o mui prudente Gama<br/>
                                Com tal cuidado e estilo lhe foi dito,<br/>
                                Que em todo o mundo espalha a clara fama,<br/>
                                Deseja agora o Rei mui satisfeito<br/>
                                Saber o que se segue no seu peito,<br/>
                                Como se partiu de Belém a armada<br/>
                                Por mares nunca dantes navegada.
                              </p>
                            </div>
                            <div className="bg-amber-50 p-6 rounded-lg border-l-4 border-amber-900">
                              <h4 className="text-amber-900 font-display font-bold text-sm uppercase tracking-wider mb-2">Resumo do Canto IV</h4>
                              <p className="text-sm text-stone-700 leading-relaxed italic">
                                Continuação da narrativa histórica: a crise de 1383-1385, a Batalha de Aljubarrota onde os portugueses vencem os castelhanos, e a expansão para África. O ponto alto é a partida da armada de Belém. Surge a figura do Velho do Restelo, que representa a oposição à expansão ultramarina, lançando profecias de desgraça e criticando a ambição de glória e cobiça que arranca os homens às suas terras.
                              </p>
                            </div>
                          </section>

                          {/* CANTO V */}
                          <section id="canto-5" className="space-y-6 scroll-mt-4">
                            <h3 className="text-2xl text-amber-900 font-display font-bold border-b-2 border-amber-900/20 pb-2">Canto V</h3>
                            <div className="space-y-4 text-sm italic font-serif leading-relaxed text-stone-800">
                              <p>
                                Assim contando ia o magnânimo Gama,<br/>
                                Quando a luz do sol já se escondia,<br/>
                                E a noite, que de sono o mundo trama,<br/>
                                As estrelas no céu já descobria;<br/>
                                Contava da viagem o que se exclama,<br/>
                                Do Fogo de Santelmo que se via,<br/>
                                E da Tromba Marinha, que espantava<br/>
                                Quem quer que pela primeira vez a olhava.
                              </p>
                            </div>
                            <div className="bg-amber-50 p-6 rounded-lg border-l-4 border-amber-900">
                              <h4 className="text-amber-900 font-display font-bold text-sm uppercase tracking-wider mb-2">Resumo do Canto V</h4>
                              <p className="text-sm text-stone-700 leading-relaxed italic">
                                Vasco da Gama narra os perigos da viagem: o Fogo de Santelmo (fenómeno elétrico nos mastros) e a Tromba Marinha. O episódio central é o encontro com o Gigante Adamastor no Cabo das Tormentas. O monstro personifica as dificuldades naturais e profetiza as tragédias que aguardam os futuros navegadores portugueses, antes de se retirar chorando a sua história de amor infeliz com Tétis. Termina a narrativa da viagem até à chegada a Melinde.
                              </p>
                            </div>
                          </section>

                          {/* CANTO VI */}
                          <section id="canto-6" className="space-y-6 scroll-mt-4">
                            <h3 className="text-2xl text-amber-900 font-display font-bold border-b-2 border-amber-900/20 pb-2">Canto VI</h3>
                            <div className="space-y-4 text-sm italic font-serif leading-relaxed text-stone-800">
                              <p>
                                Não menos o Rei de Melinde desejava<br/>
                                Ouvir o que o Gama lhe contava,<br/>
                                Que o Gama de lhe contar se deleitava,<br/>
                                Enquanto a frota o mar navegava;<br/>
                                Mas já Neptuno as ondas levantava,<br/>
                                E Baco contra os Lusos se armava,<br/>
                                Pois no palácio do deus do mar descia<br/>
                                Para tramar a morte que se via.
                              </p>
                            </div>
                            <div className="bg-amber-50 p-6 rounded-lg border-l-4 border-amber-900">
                              <h4 className="text-amber-900 font-display font-bold text-sm uppercase tracking-wider mb-2">Resumo do Canto VI</h4>
                              <p className="text-sm text-stone-700 leading-relaxed italic">
                                A armada deixa Melinde guiada por um piloto experiente. Baco, furioso, desce ao palácio de Neptuno e convoca um concílio dos deuses marinhos para lançar uma tempestade terrível contra os portugueses. Enquanto a tempestade ruge, os marinheiros ouvem o episódio dos Doze de Inglaterra contado por Fernão Veloso. Vénus intervém novamente, enviando as ninfas para seduzir os ventos e acalmar o mar. A armada chega finalmente a Calecute.
                              </p>
                            </div>
                          </section>

                          {/* CANTO VII */}
                          <section id="canto-7" className="space-y-6 scroll-mt-4">
                            <h3 className="text-2xl text-amber-900 font-display font-bold border-b-2 border-amber-900/20 pb-2">Canto VII</h3>
                            <div className="space-y-4 text-sm italic font-serif leading-relaxed text-stone-800">
                              <p>
                                Já se viam chegados à desejada<br/>
                                Terra de Calecut, onde a esperança<br/>
                                De ver a longa viagem terminada<br/>
                                Dava a todos descanso e segurança;<br/>
                                Que a gente de Malabar, mui admirada,<br/>
                                Vê chegar uma frota de tal dança,<br/>
                                Que de longes terras vinha navegando,<br/>
                                Por mares nunca dantes explorando.
                              </p>
                            </div>
                            <div className="bg-amber-50 p-6 rounded-lg border-l-4 border-amber-900">
                              <h4 className="text-amber-900 font-display font-bold text-sm uppercase tracking-wider mb-2">Resumo do Canto VII</h4>
                              <p className="text-sm text-stone-700 leading-relaxed italic">
                                Chegada à Índia. Camões faz uma exaltação de Portugal em comparação com as outras nações europeias. Vasco da Gama desembarca e é recebido pelo Catual. O monge Mouro Monçaide ajuda os portugueses servindo de intérprete. Vasco da Gama apresenta-se ao Samorim, rei de Calecute, e explica as intenções pacíficas e comerciais do Rei de Portugal.
                              </p>
                            </div>
                          </section>

                          {/* CANTO VIII */}
                          <section id="canto-8" className="space-y-6 scroll-mt-4">
                            <h3 className="text-2xl text-amber-900 font-display font-bold border-b-2 border-amber-900/20 pb-2">Canto VIII</h3>
                            <div className="space-y-4 text-sm italic font-serif leading-relaxed text-stone-800">
                              <p>
                                Enquanto Paulo ao Catual dizia<br/>
                                Os feitos dos heróis que ali pintados<br/>
                                Com tanta arte e engenho ele via,<br/>
                                Ficavam todos de espanto arrebatados;<br/>
                                Pois o Gama com glória descrevia<br/>
                                Os homens que por Deus foram chamados,<br/>
                                Para levar a Fé por todo o mundo,<br/>
                                Por este mar imenso e tão profundo.
                              </p>
                            </div>
                            <div className="bg-amber-50 p-6 rounded-lg border-l-4 border-amber-900">
                              <h4 className="text-amber-900 font-display font-bold text-sm uppercase tracking-wider mb-2">Resumo do Canto VIII</h4>
                              <p className="text-sm text-stone-700 leading-relaxed italic">
                                Paulo da Gama, a bordo, explica ao Catual o significado das figuras pintadas nas bandeiras da armada, narrando feitos históricos de heróis portugueses (Egas Moniz, D. Fuas Roupinho, etc.). Baco aparece em sonhos a um adivinho muçulmano para instigar o Samorim contra os portugueses. Vasco da Gama é retido em terra, mas consegue libertar-se e garantir o comércio através da sua astúcia e firmeza.
                              </p>
                            </div>
                          </section>

                          {/* CANTO IX */}
                          <section id="canto-9" className="space-y-6 scroll-mt-4">
                            <h3 className="text-2xl text-amber-900 font-display font-bold border-b-2 border-amber-900/20 pb-2">Canto IX</h3>
                            <div className="space-y-4 text-sm italic font-serif leading-relaxed text-stone-800">
                              <p>
                                Desta arte, os Portugueses, já de volta,<br/>
                                Levavam de Calecut a desejada<br/>
                                Carga de especiaria, em paz solta,<br/>
                                Com a armada no mar já preparada;<br/>
                                Mas Vénus, que de amor não se desvolta,<br/>
                                Prepara para a gente mui cansada<br/>
                                Um prémio que no mar lhes daria,<br/>
                                Para que o mundo a glória lhes veria.
                              </p>
                            </div>
                            <div className="bg-amber-50 p-6 rounded-lg border-l-4 border-amber-900">
                              <h4 className="text-amber-900 font-display font-bold text-sm uppercase tracking-wider mb-2">Resumo do Canto IX</h4>
                              <p className="text-sm text-stone-700 leading-relaxed italic">
                                A armada inicia a viagem de regresso. Vénus, para premiar o esforço dos navegadores, prepara a Ilha dos Amores. Convoca o seu filho Cupido para ferir as Nereidas com setas de amor. Os portugueses desembarcam na ilha paradisíaca onde são recebidos pelas ninfas. O episódio é uma alegoria da glória e dos prémios que a posteridade reserva aos heróis que realizam feitos extraordinários.
                              </p>
                            </div>
                          </section>

                          {/* CANTO X */}
                          <section id="canto-10" className="space-y-6 scroll-mt-4">
                            <h3 className="text-2xl text-amber-900 font-display font-bold border-b-2 border-amber-900/20 pb-2">Canto X</h3>
                            <div className="space-y-4 text-sm italic font-serif leading-relaxed text-stone-800">
                              <p>
                                Tétis, que com o Gama ali estava,<br/>
                                Enquanto a ninfas e heróis o banquete<br/>
                                Com tanta pompa e honra se celebrava,<br/>
                                Os segredos do mundo lhe promete;<br/>
                                Mostra-lhe o céu que o mundo rodava,<br/>
                                E como o Império Luso se mete<br/>
                                Por entre as gentes que a terra contém,<br/>
                                Desde a ocidente até ao oriente além.
                              </p>
                            </div>
                            <div className="bg-amber-50 p-6 rounded-lg border-l-4 border-amber-900">
                              <h4 className="text-amber-900 font-display font-bold text-sm uppercase tracking-wider mb-2">Resumo do Canto X</h4>
                              <p className="text-sm text-stone-700 leading-relaxed italic">
                                Durante o banquete na Ilha dos Amores, uma ninfa profetiza as futuras vitórias e conquistas dos portugueses no Oriente. Tétis conduz Vasco da Gama ao topo de uma montanha e mostra-lhe a Máquina do Mundo (a cosmologia ptolemaica) e as terras que os portugueses irão dominar. A armada regressa a Lisboa. O poema termina com o epílogo do autor, que lamenta a decadência da pátria e deixa conselhos ao jovem Rei D. Sebastião.
                              </p>
                            </div>
                          </section>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2 sticky bottom-0 bg-[#F4F1E8] pt-4 border-t border-amber-900/10">
                      <button 
                        onClick={() => setSelectedCantoToRead(null)}
                        className="flex-1 bg-amber-200 text-amber-900 py-4 font-bold uppercase text-xs tracking-widest hover:bg-amber-300 shadow-sm transition-colors"
                      >
                        Mudar Canto
                      </button>
                      <button 
                        onClick={() => { setShowLib(false); setSelectedCantoToRead(null); setReadingMode(false); }}
                        className="flex-1 bg-amber-900 text-white py-4 font-bold uppercase text-xs tracking-widest hover:bg-black shadow-sm transition-colors"
                      >
                        Fechar
                      </button>
                    </div>
                  </>
                )}
              </div>
            )}
            {!readingMode && (
              <button 
                onClick={() => { setShowLib(false); setReadingMode(false); }} 
                className="mt-8 w-full bg-amber-900 text-white py-4 font-bold text-xl uppercase tracking-widest hover:bg-black transition-colors"
              >
                Fechar Manuscrito
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
