// src/screens/OfflineScreen.tsx
import React, { useState } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  SafeAreaView, 
  TouchableOpacity, 
  ScrollView, 
  TextInput 
} from 'react-native';

const LuxePalette = {
  background: '#09090A',
  surface: '#121215',
  border: '#1F1F24',
  roseGold: '#E6C6B6',
  success: '#4CD964',
  error: '#FF3B30',
  textPrimary: '#FFFFFF',
  textSecondary: '#8A8A90',
};

const OFFLINE_DATA: Record<string, { 
  title: string, 
  icon: string, 
  questions: Array<{ q: string, options: string[], correct: string, expl: string }> 
}> = {
  gaming: {
    title: 'Gaming & E-Sport', icon: '🎮',
    questions: [
      {
        q: "Quel jeu détient le record mondial du plus grand nombre de joueurs simultanés sur Steam ?",
        options: ["Counter-Strike 2", "PUBG: BATTLEGROUNDS", "Dota 2", "Black Myth: Wukong"],
        correct: "PUBG: BATTLEGROUNDS",
        expl: "PUBG détient le record absolu avec un pic historique de plus de 3,2 millions de joueurs en simultané."
      },
      {
        q: "Quel studio de développement polonais est à l'origine de l'emblématique 'The Witcher' ?",
        options: ["Ubisoft", "CD Projekt Red", "BioWare", "Bethesda"],
        correct: "CD Projekt Red",
        expl: "CD Projekt Red a connu un succès planétaire avec The Witcher 3 avant de lancer Cyberpunk 2077."
      },
      {
        q: "Dans Minecraft, quel outil ou bloc est indispensable pour pouvoir miner de l'obsidienne ?",
        options: ["Une pioche en fer", "Une pioche en diamant", "De la dynamite (TNT)", "Une pioche en or"],
        correct: "Une pioche en diamant",
        expl: "L'obsidienne ne peut être récupérée sous forme de bloc stable qu'avec une pioche en diamant ou en Netherite."
      }
    ]
  },
  culture: {
    title: 'Culture Générale', icon: '🧠',
    questions: [
      {
        q: "Quelle reine d'Égypte légendaire était connue pour sa culture immense et sa maîtrise de plusieurs langues ?",
        options: ["Néfertiti", "Cléopâtre VII", "Hatchepsout", "Néfertari"],
        correct: "Cléopâtre VII",
        expl: "Cléopâtre était une souveraine hautement instruite, parlant au moins 9 langues, bien au-delà de sa réputation de séductrice."
      },
      {
        q: "Quel célèbre écrivain français est l'auteur du roman historique 'Les Misérables' ?",
        options: ["Émile Zola", "Gustave Flaubert", "Victor Hugo", "Honoré de Balzac"],
        correct: "Victor Hugo",
        expl: "Publié en 1862, ce chef-d'œuvre de Victor Hugo dénonce la misère sociale de l'époque en France."
      },
      {
        q: "Quel génie de la Renaissance italienne a peint le célèbre tableau de la Joconde ?",
        options: ["Michel-Ange", "Raphaël", "Léonard de Vinci", "Donatello"],
        correct: "Léonard de Vinci",
        expl: "Léonard de Vinci l'a peinte au début du XVIe siècle, et elle est aujourd'hui exposée au Musée du Louvre."
      }
    ]
  },
  info: {
    title: 'Informatique & Tech', icon: '💻',
    questions: [
      {
        q: "Quel langage de programmation utilise un serpent comme emblème et domine l'Intelligence Artificielle ?",
        options: ["JavaScript", "Java", "Python", "C++"],
        correct: "Python",
        expl: "Python est le roi incontesté de la Data Science et de l'IA grâce à sa syntaxe épurée et ses bibliothèques puissantes."
      },
      {
        q: "Que signifie l'acronyme HTML, le langage fondamental pour la structure des pages web ?",
        options: ["HyperText Markup Language", "HighTech Media Language", "HyperText Multi Language", "Home Tool Markup Language"],
        correct: "HyperText Markup Language",
        expl: "HTML permet de structurer sémantiquement une page internet à l'aide de balises imbriquées."
      },
      {
        q: "Quel protocole réseau sécurisé chiffre les données échangées entre votre navigateur et un site web ?",
        options: ["HTTP", "FTP", "HTTPS", "SMTP"],
        correct: "HTTPS",
        expl: "Le 'S' signifie Secure. Il utilise les protocoles SSL/TLS pour garantir la confidentialité du trafic."
      }
    ]
  },
  anatomie: {
    title: 'Anatomie Humaine', icon: '🫁',
    questions: [
      {
        q: "Quel est le plus grand et le plus lourd organe interne du corps humain ?",
        options: ["Le cerveau", "Les poumons", "Le foie", "Le cœur"],
        correct: "Le foie",
        expl: "Le foie pèse environ 1,5 kg chez l'adulte. La peau reste cependant le plus grand organe externe global."
      },
      {
        q: "Quel est l'os le plus long et le plus résistant du squelette humain ?",
        options: ["Le tibia", "Le fémur", "L'humérus", "La colonne vertébrale"],
        correct: "Le fémur",
        expl: "Situé au niveau de la cuisse, le fémur supporte une grande partie du poids du corps."
      },
      {
        q: "Combien de cavités ou chambres (oreillettes et ventricules) le cœur humain possède-t-il ?",
        options: ["2 cavités", "3 cavités", "4 cavités", "6 cavités"],
        correct: "4 cavités",
        expl: "Le cœur comprend deux oreillettes (en haut) et deux ventricules (en bas) pour propulser le sang."
      }
    ]
  },
  pays: {
    title: 'Pays & Capitales', icon: '🌍',
    questions: [
      {
        q: "Quelle est la capitale politique et administrative du Cameroun ?",
        options: ["Douala", "Yaoundé", "Garoua", "Kribi"],
        correct: "Yaoundé",
        expl: "Surnommée la ville aux sept collines, Yaoundé concentre les institutions politiques du pays."
      },
      {
        q: "Quelle mégapole asiatique ultra-moderne est la capitale officielle du Japon ?",
        options: ["Kyoto", "Osaka", "Tokyo", "Seoul"],
        correct: "Tokyo",
        expl: "Tokyo est le centre politique, économique et culturel de l'archipel nippon."
      },
      {
        q: "Quel pays détient le record du plus vaste territoire continental de la planète ?",
        options: ["Le Canada", "La Chine", "Les États-Unis", "La Russie"],
        correct: "La Russie",
        expl: "La Russie s'étend sur deux continents (Europe et Asie) et couvre plus de 17 millions de kilomètres carrés."
      }
    ]
  },
  luxe: {
    title: 'Univers du Luxe & Mode', icon: '✨',
    questions: [
      {
        q: "Quelle célèbre maison de haute couture française a été fondée rue Cambon à Paris par Gabrielle Chanel ?",
        options: ["Dior", "Chanel", "Yves Saint Laurent", "Louis Vuitton"],
        correct: "Chanel",
        expl: "Coco Chanel y a ouvert sa toute première boutique de mode au numéro 21 de la rue Cambon en 1910."
      },
      {
        q: "Quel motif de maroquinerie, créé en 1896, est l'image de marque mondiale de Louis Vuitton ?",
        options: ["Le cannage", "La toile Monogram", "Le tweed", "Le pied-de-poule"],
        correct: "La toile Monogram",
        expl: "Composée de fleurs géométriques et des initiales LV entrelacées, elle symbolise le luxe du voyage."
      },
      {
        q: "Quelle maison de haute joaillerie new-yorkaise est célèbre pour ses écrins bleu turquoise ?",
        options: ["Cartier", "Van Cleef & Arpels", "Tiffany & Co.", "Bulgari"],
        correct: "Tiffany & Co.",
        expl: "Le fameux 'Bleu Tiffany' est une marque déposée, indissociable de leurs créations d'exception."
      }
    ]
  },
  cinema: {
    title: 'Cinéma & Séries', icon: '🎬',
    questions: [
      {
        q: "Quel film de science-fiction réalisé par Christopher Nolan explore la relativité du temps ?",
        options: ["Inception", "Interstellar", "Tenet", "Oppenheimer"],
        correct: "Interstellar",
        expl: "Interstellar s'appuie sur de véritables théories d'astrophysique pour mettre en scène son épopée spatiale."
      },
      {
        q: "Quel volet de saga fantastique partage le record historique de 11 Oscars remportés ?",
        options: ["Harry Potter 7", "Le Seigneur des Anneaux : Le Retour du Roi", "Star Wars V", "Avatar"],
        correct: "Le Seigneur des Anneaux : Le Retour du Roi",
        expl: "Sorti en 2003, le film réalisé par Peter Jackson a réalisé un grand chelem légendaire aux Oscars."
      },
      {
        q: "Quel acteur hollywoodien incarne le charismatique Capitaine Jack Sparrow dans Pirates des Caraïbes ?",
        options: ["Brad Pitt", "Orlando Bloom", "Johnny Depp", "Tom Cruise"],
        correct: "Johnny Depp",
        expl: "Johnny Depp a été nommé aux Oscars pour ce rôle mythique qui a redéfini le film d'aventure moderne."
      }
    ]
  }
};

export default function OfflineScreen({ navigation }: any) {
  const [screenMode, setScreenMode] = useState<'MENU' | 'SETUP_TOURNEY' | 'BRACKET' | 'CHOOSE_DOMAIN' | 'GAME'>('MENU');
  
  const [playerInput, setPlayerInput] = useState('');
  const [participants, setParticipants] = useState<string[]>(['Delvira', 'AngeTrecy', 'Samira', 'Abraham']);
  
  const [tournamentTree, setTournamentTree] = useState<any[]>([]);
  const [currentRoundIdx, setCurrentRoundIdx] = useState(0);
  const [currentMatchIdx, setCurrentMatchIdx] = useState(0);
  
  const [activeDomainKey, setActiveDomainKey] = useState('culture');
  const [gameQuestionIdx, setGameQuestionIdx] = useState(0);
  
  // GESTION DU DOUBLE SYSTEME DE VOTE SUR UNE MEME QUESTION
  const [p1SelectedAnswer, setP1SelectedAnswer] = useState<string | null>(null);
  const [p2SelectedAnswer, setP2SelectedAnswer] = useState<string | null>(null);
  const [activeSubTurn, setActiveSubTurn] = useState<'P1' | 'P2' | 'REVEAL'>('P1');

  const [p1Score, setP1Score] = useState(0); 
  const [p2Score, setP2Score] = useState(0); 

  const startTournamentSetup = () => {
    let list = [...participants];
    while ((list.length & (list.length - 1)) !== 0 || list.length < 2) {
      list.push(`Élite ${list.length + 1}`);
    }

    const rounds = [];
    let currentMatches = [];
    for (let i = 0; i < list.length; i += 2) {
      currentMatches.push({ p1: list[i], p2: list[i + 1], winner: null });
    }
    rounds.push({ title: "Chocs Initiaux", matches: currentMatches });

    let totalMatches = currentMatches.length;
    while (totalMatches > 1) {
      totalMatches /= 2;
      const nextMatches = Array(totalMatches).fill(null).map(() => ({ p1: 'En attente...', p2: 'En attente...', winner: null }));
      rounds.push({ title: totalMatches === 1 ? "Confrontation Finale" : "Phase Intermédiaire", matches: nextMatches });
    }

    setTournamentTree(rounds);
    setScreenMode('BRACKET');
  };

  const getNextPlayableMatch = () => {
    for (let r = 0; r < tournamentTree.length; r++) {
      for (let m = 0; m < tournamentTree[r].matches.length; m++) {
        const match = tournamentTree[r].matches[m];
        if (match.p1 !== 'En attente...' && match.p2 !== 'En attente...' && !match.winner) {
          return { match, roundIdx: r, matchIdx: m };
        }
      }
    }
    return null;
  };

  const getGrandChampion = () => {
    if (tournamentTree.length === 0) return null;
    const lastRound = tournamentTree[tournamentTree.length - 1];
    return lastRound.matches[0].winner;
  };

  const nextPlayableData = getNextPlayableMatch();
  const grandChampion = getGrandChampion();

  const triggerMatchFlow = (rIdx: number, mIdx: number) => {
    setCurrentRoundIdx(rIdx);
    setCurrentMatchIdx(mIdx);
    setScreenMode('CHOOSE_DOMAIN'); 
  };

  const startQuizWithDomain = (domainKey: string) => {
    setActiveDomainKey(domainKey);
    setGameQuestionIdx(0);
    setP1SelectedAnswer(null);
    setP2SelectedAnswer(null);
    setActiveSubTurn('P1');
    setP1Score(0);
    setP2Score(0);
    setScreenMode('GAME');
  };

  // Traitement séquentiel des votes pour la même question
  const handleAnswerSelection = (option: string, correctOption: string) => {
    if (activeSubTurn === 'P1') {
      setP1SelectedAnswer(option);
      setActiveSubTurn('P2'); // Au tour du joueur 2 immédiatement
    } else if (activeSubTurn === 'P2') {
      setP2SelectedAnswer(option);
      
      // Les deux ont voté : on fait les calculs mathématiques des scores
      let finalP1Inc = p1SelectedAnswer === correctOption ? 1 : 0;
      let finalP2Inc = option === correctOption ? 1 : 0;

      setP1Score(prev => prev + finalP1Inc);
      setP2Score(prev => prev + finalP2Inc);
      setActiveSubTurn('REVEAL'); // On passe à la phase d'affichage des résultats
    }
  };

  const handleNextOrFinish = (totalQuestions: number, p1Name: string, p2Name: string) => {
    if (gameQuestionIdx < totalQuestions - 1) {
      // Nettoyage et passage à la question suivante
      setGameQuestionIdx(prev => prev + 1);
      setP1SelectedAnswer(null);
      setP2SelectedAnswer(null);
      setActiveSubTurn('P1');
    } else {
      // Fin de la manche complète : Sauvegarde du vainqueur dans l'arborescence
      let finalMatchWinner = p1Name;
      if (p2Score > p1Score) {
        finalMatchWinner = p2Name;
      } else if (p1Score === p2Score) {
        finalMatchWinner = p1Name; // Bris d'égalité par défaut
      }

      const updatedTree = [...tournamentTree];
      updatedTree[currentRoundIdx].matches[currentMatchIdx].winner = finalMatchWinner;

      const nextRoundIdx = currentRoundIdx + 1;
      if (nextRoundIdx < updatedTree.length) {
        const nextMatchPosition = Math.floor(currentMatchIdx / 2);
        const isPlayer1 = currentMatchIdx % 2 === 0;
        
        if (isPlayer1) {
          updatedTree[nextRoundIdx].matches[nextMatchPosition].p1 = finalMatchWinner;
        } else {
          updatedTree[nextRoundIdx].matches[nextMatchPosition].p2 = finalMatchWinner;
        }
      }

      setTournamentTree(updatedTree);
      setScreenMode('BRACKET');
    }
  };

  const activeMatch = tournamentTree[currentRoundIdx]?.matches[currentMatchIdx];
  const questionsPool = OFFLINE_DATA[activeDomainKey]?.questions || [];
  const currentQuestionData = questionsPool[gameQuestionIdx];
  
  // Nom dynamique du joueur qui doit cliquer sur l'écran tactile
  const currentTurnPlayerName = activeSubTurn === 'P1' ? activeMatch?.p1 : activeMatch?.p2;

  return (
    <SafeAreaView style={styles.container}>
      
      <View style={styles.header}>
        <Text style={styles.brandTitle}>DD'S QUIZ STUDIO</Text>
        <Text style={styles.mainSubtitle}>ARENA MULTIJOUEUR HORS-LIGNE</Text>
      </View>

      {/* 1. MENU PRINCIPAL */}
      {screenMode === 'MENU' && (
        <View style={styles.centeredContent}>
          <Text style={styles.sectionTitle}>SALON PRIVÉ</Text>
          <TouchableOpacity style={styles.luxeButton} onPress={() => setScreenMode('SETUP_TOURNEY')}>
            <Text style={styles.luxeButtonText}>CONFIGURER LE TOURNOI</Text>
            <Text style={styles.buttonDesc}>Inscrire l'Élite et générer le tableau de choc</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* 2. CONFIGURATION INSCRIPTION */}
      {screenMode === 'SETUP_TOURNEY' && (
        <View style={styles.innerLayout}>
          <Text style={styles.sectionTitle}>INSCRIPTION DES DUÉLLISTES</Text>
          <View style={styles.inputContainer}>
            <TextInput 
              style={styles.textInput}
              placeholder="Nom du participant..."
              placeholderTextColor="#555"
              value={playerInput}
              onChangeText={setPlayerInput}
            />
            <TouchableOpacity style={styles.addButton} onPress={() => {
              if(playerInput.trim()) {
                setParticipants([...participants, playerInput.trim()]);
                setPlayerInput('');
              }
            }}>
              <Text style={styles.addButtonText}>+</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.listLabel}>Membres du Salon ({participants.length}) :</Text>
          <ScrollView style={styles.badgeScroll}>
            <View style={styles.badgeWrapper}>
              {participants.map((p, idx) => (
                <View key={idx} style={styles.playerBadge}>
                  <Text style={styles.badgeText}>👑 {p}</Text>
                  <TouchableOpacity onPress={() => setParticipants(participants.filter((_, i) => i !== idx))}>
                    <Text style={{color: LuxePalette.roseGold, marginLeft: 8, fontWeight: '900'}}>×</Text>
                  </TouchableOpacity>
                </View>
              ))}
            </View>
          </ScrollView>

          <TouchableOpacity style={styles.actionButton} onPress={startTournamentSetup}>
            <Text style={styles.actionButtonText}>GÉNÉRER L'ARBORESCENCE DYNAMIQUE</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* 3. L'ARBORESCENCE */}
      {screenMode === 'BRACKET' && (
        <View style={{ flex: 1 }}>
          <View style={{ height: 260 }}>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.scrollContainer}>
              {tournamentTree.map((round, rIdx) => (
                <View key={rIdx} style={styles.roundStructure}>
                  <View style={styles.column}>
                    <Text style={styles.roundTitle}>{round.title.toUpperCase()}</Text>
                    <View style={styles.matchesList}>
                      {round.matches.map((match: any, mIdx: number) => (
                        <View key={mIdx} style={[styles.versusMatchBox, match.winner && { borderColor: LuxePalette.success }]}>
                          <Text style={[styles.playerName, match.winner === match.p1 && { color: LuxePalette.success }]}>{match.p1}</Text>
                          <View style={styles.vsSeparatorContainer}>
                            <View style={styles.vsLine} /><Text style={styles.vsText}>VS</Text><View style={styles.vsLine} />
                          </View>
                          <Text style={[styles.playerName, match.winner === match.p2 && { color: LuxePalette.success }]}>{match.p2}</Text>
                        </View>
                      ))}
                    </View>
                  </View>
                  {rIdx < tournamentTree.length - 1 && (
                    <View style={styles.laserTrackContainer}><View style={styles.laserBackgroundTrack} /></View>
                  )}
                </View>
              ))}
            </ScrollView>
          </View>

          <View style={styles.controlPanel}>
            {grandChampion ? (
              <View style={{ alignItems: 'center' }}>
                <Text style={styles.championCrown}>👑 🏆 👑</Text>
                <Text style={styles.championTitle}>TOURNOI TERMINÉ</Text>
                <Text style={styles.championName}>{grandChampion.toUpperCase()} EST L'ÉLITE SUPRÊME !</Text>
                <TouchableOpacity style={[styles.actionButton, {width: '100%', marginTop: 15}]} onPress={() => setScreenMode('MENU')}>
                  <Text style={styles.actionButtonText}>RECOMMENCER UN TOURNOI</Text>
                </TouchableOpacity>
              </View>
            ) : nextPlayableData ? (
              <View>
                <Text style={styles.panelAlert}>PROCHAIN CHOC IMMINENT</Text>
                <Text style={styles.panelMatchName}>
                  {nextPlayableData.match.p1} <Text style={{color: LuxePalette.roseGold}}>VS</Text> {nextPlayableData.match.p2}
                </Text>
                <TouchableOpacity style={styles.hugeLaunchButton} onPress={() => triggerMatchFlow(nextPlayableData.roundIdx, nextPlayableData.matchIdx)}>
                  <Text style={styles.hugeButtonText}>✨ SÉLECTIONNER LE THÈME DU CHOC ✨</Text>
                </TouchableOpacity>
              </View>
            ) : (
              <Text style={styles.bracketNotice}>En attente de calcul des combats...</Text>
            )}
          </View>
        </View>
      )}

      {/* 4. CHOIX DE LA SPHERE */}
      {screenMode === 'CHOOSE_DOMAIN' && (
        <View style={styles.innerLayout}>
          <Text style={styles.sectionTitle}>SÉLECTIONNEZ LA SPHÈRE DU DUEL</Text>
          <Text style={styles.matchHighlight}>{activeMatch?.p1} ⚔️ {activeMatch?.p2}</Text>
          
          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 30 }}>
            {Object.keys(OFFLINE_DATA).map((key) => {
              const domain = OFFLINE_DATA[key];
              return (
                <TouchableOpacity key={key} style={styles.domainCard} onPress={() => startQuizWithDomain(key)}>
                  <Text style={styles.domainIcon}>{domain.icon}</Text>
                  <View style={{ flex: 1, marginLeft: 15 }}>
                    <Text style={styles.domainName}>{domain.title}</Text>
                    <Text style={styles.domainMeta}>{domain.questions.length} Questions synchronisées</Text>
                  </View>
                  <Text style={styles.arrowIcon}>→</Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>
      )}

      {/* 5. ARÈNE DE QUIZ AVEC LE FLUX DE VOTE SYNCHRONISÉ */}
      {screenMode === 'GAME' && currentQuestionData && (
        <View style={styles.innerLayout}>
          <View style={styles.gameHeader}>
            <Text style={styles.domainIndicator}>{OFFLINE_DATA[activeDomainKey].icon} {OFFLINE_DATA[activeDomainKey].title.toUpperCase()}</Text>
            
            <Text style={styles.scoreBoardText}>
              🔥 {activeMatch?.p1} ({p1Score})  —  ({p2Score}) {activeMatch?.p2}
            </Text>
            
            {/* Boîte dynamique indiquant l'état actuel de la question */}
            <View style={[
              styles.turnIndicatorBox, 
              activeSubTurn === 'REVEAL' && { borderColor: LuxePalette.success, backgroundColor: 'rgba(76, 217, 100, 0.05)' }
            ]}>
              <Text style={[styles.turnIndicatorText, activeSubTurn === 'REVEAL' && { color: LuxePalette.success }]}>
                {activeSubTurn === 'REVEAL' ? "📢 RÉSULTATS DE LA QUESTION" : `👉 VOTE DE : ${currentTurnPlayerName}`}
              </Text>
            </View>

            <Text style={styles.questionProgressLabel}>Question {gameQuestionIdx + 1} sur {questionsPool.length}</Text>
          </View>

          <View style={styles.questionBox}>
            <Text style={styles.questionText}>{currentQuestionData.q}</Text>
          </View>

          <View style={styles.optionsList}>
            {currentQuestionData.options.map((option, idx) => {
              const isCorrect = option === currentQuestionData.correct;
              
              let optionStyle = {};
              let badgeVoters: string[] = [];

              // Application des couleurs premium UNIQUEMENT en phase de révélation
              if (activeSubTurn === 'REVEAL') {
                if (isCorrect) {
                  optionStyle = styles.correctOption;
                } else {
                  if (option === p1SelectedAnswer || option === p2SelectedAnswer) {
                    optionStyle = styles.wrongOption;
                  }
                }

                // Infiltration textuelle pour savoir qui a cliqué sur quoi
                if (option === p1SelectedAnswer) badgeVoters.push(activeMatch?.p1);
                if (option === p2SelectedAnswer) badgeVoters.push(activeMatch?.p2);
              }

              return (
                <TouchableOpacity 
                  key={idx} 
                  disabled={activeSubTurn === 'REVEAL'}
                  style={[styles.optionButton, optionStyle]}
                  onPress={() => handleAnswerSelection(option, currentQuestionData.correct)}
                >
                  <Text style={styles.optionText}>
                    {option} 
                    {badgeVoters.length > 0 && (
                      <Text style={styles.voterBadgeText}>  [{badgeVoters.join(' & ')}]</Text>
                    )}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {activeSubTurn === 'REVEAL' && (
            <View style={{ marginTop: 15 }}>
              <View style={styles.explCard}>
                <Text style={styles.explText}>💡 {currentQuestionData.expl}</Text>
              </View>
              
              <TouchableOpacity 
                style={styles.actionButton} 
                onPress={() => handleNextOrFinish(questionsPool.length, activeMatch?.p1, activeMatch?.p2)}
              >
                <Text style={styles.actionButtonText}>
                  {gameQuestionIdx === questionsPool.length - 1 ? "CLÔTURER LE MATCH ET VOIR L'ARBRE →" : "PASSION SUIVANTE →"}
                </Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      )}

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: LuxePalette.background },
  header: { marginTop: 20, alignItems: 'center', paddingHorizontal: 24 },
  brandTitle: { color: LuxePalette.roseGold, fontSize: 22, fontWeight: '950', letterSpacing: 5 },
  mainSubtitle: { color: LuxePalette.textSecondary, fontSize: 10, fontWeight: '700', letterSpacing: 2, marginTop: 6 },
  centeredContent: { flex: 1, justifyContent: 'center', paddingHorizontal: 30 },
  innerLayout: { flex: 1, paddingHorizontal: 24, marginTop: 15 },
  sectionTitle: { color: LuxePalette.roseGold, fontSize: 13, fontWeight: '900', letterSpacing: 2, marginVertical: 12, textAlign: 'center' },
  matchHighlight: { color: '#FFF', fontSize: 14, fontWeight: '700', textAlign: 'center', marginBottom: 20 },
  luxeButton: { borderWidth: 1.5, borderColor: LuxePalette.roseGold, padding: 20, borderRadius: 8, backgroundColor: LuxePalette.surface, alignItems: 'center' },
  luxeButtonText: { color: LuxePalette.roseGold, fontSize: 14, fontWeight: '850', letterSpacing: 1.5 },
  buttonDesc: { color: LuxePalette.textSecondary, fontSize: 11, marginTop: 4 },
  inputContainer: { flexDirection: 'row', marginBottom: 15 },
  textInput: { flex: 1, backgroundColor: LuxePalette.surface, borderWidth: 1, borderColor: LuxePalette.border, borderRadius: 6, paddingHorizontal: 15, color: '#FFF' },
  addButton: { backgroundColor: LuxePalette.roseGold, width: 50, marginLeft: 10, borderRadius: 6, justifyContent: 'center', alignItems: 'center' },
  addButtonText: { color: '#000', fontSize: 20, fontWeight: 'bold' },
  listLabel: { color: LuxePalette.textSecondary, fontSize: 12, marginBottom: 10, fontWeight: '700' },
  badgeScroll: { maxHeight: 100, marginBottom: 15 },
  badgeWrapper: { flexDirection: 'row', flexWrap: 'wrap' },
  playerBadge: { flexDirection: 'row', alignItems: 'center', backgroundColor: LuxePalette.surface, borderWidth: 1, borderColor: LuxePalette.border, paddingVertical: 6, paddingHorizontal: 12, borderRadius: 20, marginRight: 8, marginBottom: 8 },
  badgeText: { color: '#FFF', fontSize: 12, fontWeight: '600' },
  actionButton: { borderWidth: 1, borderColor: LuxePalette.roseGold, paddingVertical: 16, borderRadius: 6, alignItems: 'center', marginTop: 15 },
  actionButtonText: { color: LuxePalette.roseGold, fontSize: 11, fontWeight: '800', letterSpacing: 1.5 },
  scrollContainer: { paddingHorizontal: 20, alignItems: 'center' },
  roundStructure: { flexDirection: 'row', alignItems: 'center' },
  column: { width: 180, alignItems: 'center' },
  roundTitle: { color: LuxePalette.roseGold, fontSize: 10, fontWeight: '800', letterSpacing: 1.5, marginBottom: 15 },
  matchesList: { width: '100%' },
  versusMatchBox: { width: '100%', backgroundColor: LuxePalette.surface, borderRadius: 6, borderWidth: 1, borderColor: LuxePalette.border, paddingVertical: 8, marginVertical: 8, alignItems: 'center' },
  playerName: { color: LuxePalette.textPrimary, fontSize: 12, fontWeight: '600' },
  vsSeparatorContainer: { flexDirection: 'row', alignItems: 'center', width: '60%', marginVertical: 2 },
  vsLine: { flex: 1, height: 0.5, backgroundColor: LuxePalette.border },
  vsText: { color: LuxePalette.textSecondary, fontSize: 8, fontWeight: '700', paddingHorizontal: 4 },
  laserTrackContainer: { width: 30, alignItems: 'center' },
  laserBackgroundTrack: { height: 1, backgroundColor: LuxePalette.border, width: '100%' },
  controlPanel: { backgroundColor: LuxePalette.surface, margin: 24, padding: 20, borderRadius: 12, borderWidth: 1, borderColor: LuxePalette.border },
  panelAlert: { color: LuxePalette.roseGold, fontSize: 10, fontWeight: '900', letterSpacing: 2, textAlign: 'center' },
  panelMatchName: { color: '#FFF', fontSize: 18, fontWeight: '800', textAlign: 'center', marginVertical: 10 },
  hugeLaunchButton: { backgroundColor: LuxePalette.roseGold, paddingVertical: 16, borderRadius: 8, alignItems: 'center', marginTop: 5 },
  hugeButtonText: { color: '#000', fontSize: 12, fontWeight: '900', letterSpacing: 1 },
  bracketNotice: { color: LuxePalette.textSecondary, fontSize: 11, textAlign: 'center' },
  championCrown: { fontSize: 32, marginBottom: 5 },
  championTitle: { color: LuxePalette.success, fontSize: 12, fontWeight: '900', letterSpacing: 2 },
  championName: { color: '#FFF', fontSize: 16, fontWeight: '900', marginTop: 5, textAlign: 'center' },
  domainCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: LuxePalette.surface, borderWidth: 1, borderColor: LuxePalette.border, borderRadius: 10, padding: 16, marginVertical: 6 },
  domainIcon: { fontSize: 24 },
  domainName: { color: LuxePalette.textPrimary, fontSize: 14, fontWeight: '700' },
  domainMeta: { color: LuxePalette.textSecondary, fontSize: 11, marginTop: 2 },
  arrowIcon: { color: LuxePalette.roseGold, fontSize: 16 },
  gameHeader: { alignItems: 'center', marginBottom: 15, width: '100%' },
  domainIndicator: { color: LuxePalette.roseGold, fontSize: 12, fontWeight: '900', letterSpacing: 2 },
  scoreBoardText: { color: '#FFF', fontSize: 18, fontWeight: '800', marginTop: 8 },
  turnIndicatorBox: { backgroundColor: 'rgba(230, 198, 182, 0.1)', paddingVertical: 6, paddingHorizontal: 16, borderRadius: 20, borderWidth: 1, borderColor: LuxePalette.roseGold, marginVertical: 8 },
  turnIndicatorText: { color: LuxePalette.roseGold, fontSize: 11, fontWeight: '900', letterSpacing: 1 },
  questionProgressLabel: { color: LuxePalette.textSecondary, fontSize: 11, fontWeight: '600' },
  questionBox: { backgroundColor: LuxePalette.surface, borderRadius: 10, padding: 20, borderWidth: 1, borderColor: LuxePalette.border, marginBottom: 15 },
  questionText: { color: '#FFF', fontSize: 15, fontWeight: '700', lineHeight: 22, textAlign: 'center' },
  optionsList: { width: '100%' },
  optionButton: { backgroundColor: LuxePalette.surface, borderWidth: 1, borderColor: LuxePalette.border, borderRadius: 6, paddingVertical: 14, paddingHorizontal: 16, marginVertical: 5 },
  optionText: { color: '#FFF', fontSize: 13, fontWeight: '600' },
  correctOption: { borderColor: LuxePalette.success, backgroundColor: 'rgba(76, 217, 100, 0.1)' },
  wrongOption: { borderColor: LuxePalette.error, backgroundColor: 'rgba(255, 59, 48, 0.1)' },
  voterBadgeText: { color: LuxePalette.roseGold, fontSize: 11, fontWeight: '700' },
  explCard: { backgroundColor: '#000', padding: 12, borderRadius: 6, borderWidth: 0.5, borderColor: LuxePalette.border },
  explText: { color: LuxePalette.textSecondary, fontSize: 11, lineHeight: 16 },
});
