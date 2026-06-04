// src/screens/TournamentScreen.tsx
import React, { useEffect, useRef, useState } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  SafeAreaView, 
  Animated, 
  TouchableOpacity, 
  ScrollView,
  Dimensions,
  Easing
} from 'react-native';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

// Palette Signature : Profondeur, Luxe & Éclat Rose Gold
const Palette = {
  bg: '#0A0A0B',           // Noir de jais profond pour le contraste
  cardBg: '#131316',       // Surface de carte épurée
  border: '#1F1F24',       // Bordure discrète
  roseGold: '#D7BFB1',     // Rose Gold riche
  champagne: '#F0E6D2',    // Champagne brillant pour les connexions
  success: '#4CD964',      // Vert émeraude pour les vainqueurs
  glow: 'rgba(215, 191, 177, 0.15)', // Lueur subtile pour la profondeur
  textPrimary: '#FFFFFF',
  textSecondary: '#8A8A90',
};

// Données de test (Scalable)
const DATA_PARTICIPANTS = [
  'Delvira', 'AngeTrecy', 'Samira', 'Abraham', 
  'Laure_nel', 'Cindy Ornella', 'Innocent', 'Maman'
];

export default function TournamentScreen({ navigation }: any) {
  const [rounds, setRounds] = useState<any[]>([]);
  
  // Tableaux de références d'animation
  const animColumns = useRef<Animated.Value[]>([]).current;
  const animLines = useRef<Animated.Value[]>([]).current;

  useEffect(() => {
    buildDynamicBracket(DATA_PARTICIPANTS);
  }, []);

  // Générateur d'arborescence mathématique pure
  const buildDynamicBracket = (players: string[]) => {
    let list = [...players];
    while ((list.length & (list.length - 1)) !== 0 || list.length < 2) {
      list.push(`Élite ${list.length + 1}`);
    }

    const calculatedRounds = [];
    let currentMatches = [];

    // Phase 1 (Initialisation)
    for (let i = 0; i < list.length; i += 2) {
      currentMatches.push({
        p1: list[i], p2: list[i + 1],
        score1: '--', score2: '--', winner: null
      });
    }
    
    let totalMatches = currentMatches.length;
    let roundIndex = 1;
    calculatedRounds.push({ title: `Confrontation ${roundIndex}`, matches: currentMatches });

    // Phases suivantes dynamiques jusqu'à la finale unique
    while (totalMatches > 1) {
      totalMatches = totalMatches / 2;
      roundIndex++;
      const nextMatches = Array(totalMatches).fill(null).map(() => ({
        p1: 'En attente...', p2: 'En attente...',
        score1: '--', score2: '--', winner: null
      }));
      
      const title = totalMatches === 1 ? 'Choc Final' : `Confrontation ${roundIndex}`;
      calculatedRounds.push({ title, matches: nextMatches });
    }

    // Initialisation des refs d'animation basées sur le nombre de colonnes générées
    calculatedRounds.forEach((_, index) => {
      animColumns[index] = new Animated.Value(0);
      if (index < calculatedRounds.length - 1) {
        animLines[index] = new Animated.Value(0);
      }
    });

    setRounds(calculatedRounds);
    // Lance la séquence d'animation après le rendu des états
    setTimeout(() => triggerRoyalSequence(calculatedRounds.length), 300);
  };

  // Séquence d'apparition "Royale" : Colonne 1 -> Laser 1 -> Colonne 2...
  const triggerRoyalSequence = (totalRounds: number) => {
    const sequence: any[] = [];

    for (let i = 0; i < totalRounds; i++) {
      // Éparpillement élégant de la colonne (Fade + Scale + Rotation légère)
      sequence.push(Animated.parallel([
        Animated.timing(animColumns[i], {
          toValue: 1,
          duration: 900,
          easing: Easing.out(Easing.back(1.5)),
          useNativeDriver: true,
        })
      ]));

      // Si ce n'est pas le dernier tour, on trace le laser vers la colonne suivante
      if (i < totalRounds - 1) {
        sequence.push(Animated.timing(animLines[i], {
          toValue: 1,
          duration: 1100,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: false, // Nécessaire pour l'animation de largeur
        }));
      }
    }

    Animated.sequence(sequence).start();
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* En-tête Haute Couture */}
      <View style={styles.header}>
        <Text style={styles.brandTitle}>DD'S QUIZ STUDIO</Text>
        <Text style={styles.mainSubtitle}>ANALYSE ET ARBORESCENCE SUPRÊME</Text>
      </View>

      {/* Arène visuelle défilable */}
      <View style={styles.bracketWrapper}>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.scrollContainer}
        >
          {rounds.map((round, rIdx) => {
            // Configuration de l'animation d'apparition de la colonne
            const opacity = animColumns[rIdx] || 0;
            const scale = (animColumns[rIdx] || new Animated.Value(0)).interpolate({
              inputRange: [0, 1],
              outputRange: [0.8, 1],
            });
            const rotateX = (animColumns[rIdx] || new Animated.Value(0)).interpolate({
              inputRange: [0, 1],
              outputRange: ['15deg', '0deg'],
            });

            // Configuration de l'animation du tracé laser horizontal
            const lineWidth = animLines[rIdx] ? animLines[rIdx].interpolate({
              inputRange: [0, 1],
              outputRange: ['0%', '100%']
            }) : '0%';

            return (
              <View key={rIdx} style={styles.roundStructure}>
                
                {/* Colonne de Matchs "Floating Luxe" */}
                <Animated.View style={[
                  styles.column, 
                  { opacity, transform: [{ scale }, { rotateX }] }
                ]}>
                  <Text style={styles.roundTitle}>{round.title.toUpperCase()}</Text>
                  
                  <View style={styles.matchesList}>
                    {round.matches.map((match: any, mIdx: any) => (
                      <View key={mIdx} style={styles.versusMatchCard}>
                        
                        {/* Adversaire 1 */}
                        <View style={styles.playerRow}>
                          <Text style={styles.playerName}>{match.p1}</Text>
                          <Text style={styles.playerScore}>{match.score1}</Text>
                        </View>
                        
                        {/* Séparateur VERSUS "Gravé" */}
                        <View style={styles.vsSeparatorContainer}>
                          <View style={styles.vsLine} />
                          <View style={styles.vsBadge}>
                            <Text style={styles.vsText}>VS</Text>
                          </View>
                          <View style={styles.vsLine} />
                        </View>

                        {/* Adversaire 2 */}
                        <View style={styles.playerRow}>
                          <Text style={styles.playerName}>{match.p2}</Text>
                          <Text style={styles.playerScore}>{match.score2}</Text>
                        </View>
                        
                        {/* Lueur Rose Gold de fond de carte */}
                        <View style={styles.cardGlowOverlay} />
                      </View>
                    ))}
                  </View>
                </Animated.View>

                {/* Trait de liaison "Laser Champagne" */}
                {rIdx < rounds.length - 1 && (
                  <View style={styles.laserTrackContainer}>
                    <View style={styles.laserBackgroundTrack}>
                      <Animated.View style={[styles.laserFill, { width: lineWidth }]} />
                    </View>
                  </View>
                )}
              </View>
            );
          })}
        </ScrollView>
      </View>

      {/* Pied de page Premium */}
      <View style={styles.footer}>
        <TouchableOpacity 
          style={styles.premiumButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.premiumButtonText}>RETOURNER AU SALON D'ANALYSE</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Palette.bg,
  },
  header: {
    marginTop: SCREEN_HEIGHT * 0.04,
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  brandTitle: {
    color: Palette.roseGold,
    fontSize: 24,
    fontWeight: '900',
    letterSpacing: 6,
    textShadowColor: 'rgba(215, 191, 177, 0.3)',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 10,
  },
  mainSubtitle: {
    color: Palette.textSecondary,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 2,
    marginTop: 6,
    opacity: 0.8,
  },
  bracketWrapper: {
    flex: 1,
    justifyContent: 'center',
  },
  scrollContainer: {
    paddingHorizontal: 35,
    alignItems: 'center',
    paddingVertical: 30,
  },
  roundStructure: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  column: {
    width: 230,
    alignItems: 'center',
  },
  roundTitle: {
    color: Palette.roseGold,
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 3,
    marginBottom: 30,
    textTransform: 'uppercase',
  },
  matchesList: {
    width: '100%',
    justifyContent: 'center',
  },
  versusMatchCard: {
    width: '100%',
    backgroundColor: Palette.cardBg,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Palette.border,
    paddingVertical: 10,
    marginVertical: 15,
    // Neumorphisme subtil (Ombres portées)
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 8, // Pour Android
    position: 'relative',
    overflow: 'hidden',
  },
  playerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingVertical: 14,
  },
  playerName: {
    color: Palette.textPrimary,
    fontSize: 14,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  playerScore: {
    color: Palette.roseGold,
    fontSize: 13,
    fontWeight: '800',
  },
  vsSeparatorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    marginVertical: 4,
  },
  vsLine: {
    flex: 1,
    height: 1,
    backgroundColor: Palette.border,
  },
  vsBadge: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    backgroundColor: Palette.bg, // Découpe le trait proprement
    borderWidth: 1,
    borderColor: Palette.border,
    borderRadius: 5,
    marginHorizontal: 8,
  },
  vsText: {
    color: Palette.roseGold,
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 1.5,
  },
  cardGlowOverlay: {
    position: 'absolute',
    top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: Palette.glow, // Lueur de fond discrète
    borderRadius: 12,
  },
  // Rails horizontaux du laser
  laserTrackContainer: {
    width: 55,
    alignItems: 'center',
    justifyContent: 'center',
  },
  laserBackgroundTrack: {
    height: 2,
    backgroundColor: Palette.border,
    width: '100%',
    position: 'relative',
  },
  laserFill: {
    height: '100%',
    backgroundColor: Palette.champagne,
    // Éclat brillant du laser
    shadowColor: Palette.champagne,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 5,
  },
  footer: {
    paddingHorizontal: 30,
    paddingBottom: SCREEN_HEIGHT * 0.05,
  },
  premiumButton: {
    borderWidth: 1.5,
    borderColor: Palette.roseGold,
    backgroundColor: 'transparent',
    paddingVertical: 18,
    borderRadius: 8,
    alignItems: 'center',
    shadowColor: Palette.roseGold,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
  },
  premiumButtonText: {
    color: Palette.roseGold,
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 2.5,
  },
});