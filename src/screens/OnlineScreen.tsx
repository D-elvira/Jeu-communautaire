// src/screens/OnlineScreen.tsx
import React, { useState } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  TouchableOpacity, 
  SafeAreaView, 
  TextInput, 
  ScrollView, 
  Alert,
  Share
} from 'react-native';
import { Palette } from '../theme/colors';

export default function OnlineScreen({ navigation }: any) {
  const [inRoom, setInRoom] = useState(false);
  const [roomCode, setRoomCode] = useState('');
  const [fileStatus, setFileStatus] = useState<string | null>(null);

  // Liste fictive des joueuses/joueurs qui rejoignent ton salon en temps réel
  const [players, setPlayers] = useState([
    { id: '1', pseudo: 'Vous (Boss)', avatar: '👑', ready: true },
    { id: '2', pseudo: 'Samira_Dev', avatar: '✨', ready: false },
    { id: '3', pseudo: 'AngeTrecy', avatar: '🦅', ready: false },
  ]);

  // Fonction pour générer un code de salon unique (Style Google Meet)
  const handleCreateRoom = () => {
    const generatedCode = 'MEET-' + Math.random().toString(36).substring(2, 8).toUpperCase();
    setRoomCode(generatedCode);
    setInRoom(true);
  };

  // Fonction pour partager le lien d'accès du salon
  const handleShareLink = async () => {
    try {
      await Share.share({
        message: `Rejoins mon salon de duel sur Quiz Intelligence ! Code d'accès : ${roomCode}\nLien : https://quizia.app/room/${roomCode}`,
      });
    } catch (error) {
      console.error("Erreur de partage", error);
    }
  };

  // Simulation de l'envoi d'un document à l'IA
  const handleUpload = (type: 'vocal' | 'pdf' | 'photo') => {
    setFileStatus(`Fichier ${type.toUpperCase()} chargé avec succès. L'IA analyse le contenu...`);
    Alert.alert('Moteur IA activé', `Votre document (${type}) a été envoyé. Les questions personnalisées sont en cours de génération.`);
    
    // On simule que tout le monde passe au vert (prêt) dès que le fichier est chargé
    setTimeout(() => {
      setPlayers(prev => prev.map(p => ({ ...p, ready: true })));
    }, 2000);
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* BOUTON RETOUR PREMIUM */}
      <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
        <Text style={{ color: Palette.roseGold, fontWeight: '700' }}>← Retour</Text>
      </TouchableOpacity>

      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        
        {/* CAS 1 : L'UTILISATEUR N'EST PAS ENCORE DANS UN SALON */}
        {!inRoom ? (
          <View style={{ width: '100%', marginTop: 20 }}>
            <Text style={styles.title}>Salon Privé IA</Text>
            <Text style={styles.subtitle}>Créez votre espace de jeu ou rejoignez une table existante.</Text>

            {/* Bloc Créer un salon */}
            <TouchableOpacity style={styles.actionCard} onPress={handleCreateRoom}>
              <Text style={styles.cardEmoji}>👑</Text>
              <Text style={styles.cardTitle}>CRÉER UN NOUVEAU SALON</Text>
              <Text style={styles.cardDesc}>Générez un lien d'accès unique et devenez l'hôte de la partie.</Text>
            </TouchableOpacity>

            <View style={styles.separatorContainer}>
              <View style={styles.line} /><Text style={styles.orText}>OU</Text><View style={styles.line} />
            </View>

            {/* Bloc Rejoindre un salon */}
            <View style={styles.joinCard}>
              <Text style={styles.joinTitle}>Rejoindre via un code</Text>
              <TextInput 
                style={styles.input}
                placeholder="Ex: MEET-A8F4K2"
                placeholderTextColor="#555"
                autoCapitalize="characters"
                value={roomCode}
                onChangeText={setRoomCode}
              />
              <TouchableOpacity 
                style={[styles.goldButton, { backgroundColor: Palette.surface, borderWidth: 1, borderColor: Palette.roseGold }]}
                onPress={() => roomCode.trim() !== '' ? setInRoom(true) : Alert.alert('Oups', 'Entrez un code valide.')}
              >
                <Text style={[styles.goldButtonText, { color: Palette.roseGold }]}>REJOINDRE LE DUEL</Text>
              </TouchableOpacity>
            </View>
          </View>
        ) : (
          
          // CAS 2 : L'UTILISATEUR EST DANS LE SALON (LOBBY ACVE_INVITÉS)
          <View style={{ width: '100%', marginTop: 20 }}>
            <Text style={styles.title}>Votre Lobby Privé</Text>
            
            {/* Boîte d'invitation Style Meet */}
            <View style={styles.linkBox}>
              <View>
                <Text style={styles.linkLabel}>LIEN D'ACCÈS UNIQUES</Text>
                <Text style={styles.linkText}>quizia.app/room/{roomCode}</Text>
              </View>
              <TouchableOpacity style={styles.shareBadge} onPress={handleShareLink}>
                <Text style={styles.shareBadgeText}>INVITER</Text>
              </TouchableOpacity>
            </View>

            {/* SECTION SOURCE DE DONNÉES POUR L'IA */}
            <Text style={styles.sectionTitle}>🧠 1. Alimemter l'Intelligence Artificielle</Text>
            <Text style={styles.sectionDesc}>Soumettez le document sur lequel l'IA va baser ses questions.</Text>
            
            <View style={styles.uploadRow}>
              <TouchableOpacity style={styles.uploadBox} onPress={() => handleUpload('vocal')}>
                <Text style={styles.uploadIcon}>🎙️</Text>
                <Text style={styles.uploadText}>Voice Note</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.uploadBox} onPress={() => handleUpload('pdf')}>
                <Text style={styles.uploadIcon}>📄</Text>
                <Text style={styles.uploadText}>PDF / Word</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.uploadBox} onPress={() => handleUpload('photo')}>
                <Text style={styles.uploadIcon}>📸</Text>
                <Text style={styles.uploadText}>Photo / Capture</Text>
              </TouchableOpacity>
            </View>

            {fileStatus && <Text style={styles.statusText}>{fileStatus}</Text>}

            {/* LISTE DES JOUEURS CONNECTÉS */}
            <Text style={styles.sectionTitle}>👥 2. Liste d'attente des participants</Text>
            <View style={styles.playerList}>
              {players.map(player => (
                <View key={player.id} style={styles.playerRow}>
                  <View style={styles.playerInfo}>
                    <Text style={styles.playerAvatar}>{player.avatar}</Text>
                    <Text style={styles.playerPseudo}>{player.pseudo}</Text>
                  </View>
                  <View style={[styles.statusBadge, player.ready ? styles.ready : styles.waiting]}>
                    <Text style={styles.statusBadgeText}>{player.ready ? 'PRÊT' : 'EN ATTENTE'}</Text>
                  </View>
                </View>
              ))}
            </View>

            {/* BOUTON DE LANCEMENT ULTIME */}
            <TouchableOpacity 
  style={[styles.goldButton, { marginTop: 30 }]}
  onPress={() => {
    if (!fileStatus) {
      Alert.alert('Configuration incomplète', 'Vous devez d’abord soumettre un document ou un vocal à l’IA avant de lancer.');
      return;
    }
    // On remplace l'ancienne alerte par la vraie navigation vers l'arborescence
    navigation.navigate('Tournament');
  }}
>
  <Text style={styles.goldButtonText}>LANCER LE TOURNOI</Text>
</TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Palette.background,
  },
  scrollContainer: {
    padding: 24,
    alignItems: 'center',
  },
  backButton: {
    alignSelf: 'flex-start',
    marginLeft: 24,
    marginTop: 15,
    paddingVertical: 8,
    paddingHorizontal: 14,
    backgroundColor: Palette.surface,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: Palette.border,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: Palette.textPrimary,
    letterSpacing: 0.5,
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 14,
    color: Palette.textSecondary,
    lineHeight: 20,
    marginBottom: 30,
  },
  actionCard: {
    backgroundColor: Palette.surface,
    borderRadius: 20,
    padding: 24,
    borderWidth: 1,
    borderColor: Palette.roseGold + '30',
    alignItems: 'center',
  },
  cardEmoji: {
    fontSize: 36,
    marginBottom: 10,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: Palette.roseGold,
    letterSpacing: 2,
    marginBottom: 8,
  },
  cardDesc: {
    fontSize: 13,
    color: Palette.textSecondary,
    textAlign: 'center',
    lineHeight: 18,
  },
  separatorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 30,
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: Palette.border,
  },
  orText: {
    color: Palette.textSecondary,
    paddingHorizontal: 15,
    fontSize: 12,
    fontWeight: '700',
  },
  joinCard: {
    backgroundColor: Palette.surface,
    borderRadius: 20,
    padding: 24,
    borderWidth: 1,
    borderColor: Palette.border,
  },
  joinTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Palette.textPrimary,
    marginBottom: 15,
  },
  input: {
    backgroundColor: Palette.background,
    color: Palette.textPrimary,
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    borderWidth: 1,
    borderColor: Palette.border,
    marginBottom: 15,
    letterSpacing: 2,
    textAlign: 'center',
    fontWeight: '700',
  },
  linkBox: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#1A1413',
    borderWidth: 1,
    borderColor: Palette.roseGold + '40',
    padding: 16,
    borderRadius: 16,
    marginBottom: 35,
  },
  linkLabel: {
    fontSize: 10,
    fontWeight: '900',
    color: Palette.roseGold,
    letterSpacing: 1.5,
    marginBottom: 4,
  },
  linkText: {
    color: Palette.textPrimary,
    fontSize: 15,
    fontWeight: '600',
  },
  shareBadge: {
    backgroundColor: Palette.roseGold,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 10,
  },
  shareBadgeText: {
    color: Palette.background,
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Palette.textPrimary,
    marginTop: 10,
    marginBottom: 4,
  },
  sectionDesc: {
    fontSize: 13,
    color: Palette.textSecondary,
    marginBottom: 15,
  },
  uploadRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: 15,
  },
  uploadBox: {
    width: '31%',
    backgroundColor: Palette.surface,
    borderWidth: 1,
    borderColor: Palette.border,
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
  },
  uploadIcon: {
    fontSize: 26,
    marginBottom: 6,
  },
  uploadText: {
    fontSize: 11,
    color: Palette.textPrimary,
    fontWeight: '600',
  },
  statusText: {
    fontSize: 13,
    color: '#90DE8E',
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 25,
  },
  playerList: {
    backgroundColor: Palette.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Palette.border,
    paddingHorizontal: 16,
    marginTop: 10,
  },
  playerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: Palette.background,
  },
  playerInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  playerAvatar: {
    fontSize: 22,
    marginRight: 12,
  },
  playerPseudo: {
    color: Palette.textPrimary,
    fontSize: 15,
    fontWeight: '600',
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
  },
  ready: {
    backgroundColor: '#1E2D1F',
  },
  waiting: {
    backgroundColor: '#2D231E',
  },
  statusBadgeText: {
    fontSize: 10,
    fontWeight: '800',
    color: Palette.textPrimary,
  },
  goldButton: {
    backgroundColor: Palette.roseGold,
    paddingVertical: 18,
    borderRadius: 14,
    alignItems: 'center',
    width: '100%',
  },
  goldButtonText: {
    color: Palette.background,
    fontSize: 14,
    fontWeight: '800',
    letterSpacing: 2,
  },
});
