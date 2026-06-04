// src/screens/OnboardingScreen.tsx
import React, { useState } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  TextInput, 
  TouchableOpacity, 
  SafeAreaView, 
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Palette } from '../theme/colors';

// Sélection d'emojis version chic/empire
const PREMIUM_AVATARS = ['🐰', '🐶', '🦓', '🦁', '🦅', '🦊'];

export default function OnboardingScreen({ navigation }: any) {
  const [pseudo, setPseudo] = useState('');
  const [avatar, setAvatar] = useState(PREMIUM_AVATARS[0]);

  const handleValidation = async () => {
    if (pseudo.trim() === '') {
      Alert.alert('Signature requise', 'Veuillez entrer un pseudonyme pour incarner votre profil.');
      return;
    }

    try {
      // Sauvegarde locale
      await AsyncStorage.setItem('@user_pseudo', pseudo);
      await AsyncStorage.setItem('@user_avatar', avatar);
      
      // Redirection définitive vers l'accueil (impossible de revenir en arrière)
      navigation.replace('Home');
    } catch (e) {
      Alert.alert('Erreur', 'Impossible de configurer le profil.');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
        style={{ flex: 1, width: '100%' }}
      >
        <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
          
          {/* Header */}
          <View style={styles.headerContainer}>
            <Text style={styles.brandTitle}>QUIZ</Text>
            <Text style={styles.brandSubtitle}>INTELLIGENCE</Text>
            <View style={styles.goldLine} />
          </View>

          {/* Formulaire */}
          <View style={styles.card}>
            <Text style={styles.sectionTitle}>Incarnez votre profil</Text>
            <Text style={styles.description}>
              Choisissez l'avatar et le nom qui s'afficheront lors de vos duels de l'arborescence.
            </Text>

            {/* Sélecteur d'avatar */}
            <Text style={styles.label}>Votre Icône :</Text>
            <View style={styles.avatarGrid}>
              {PREMIUM_AVATARS.map((item) => (
                <TouchableOpacity
                  key={item}
                  style={[styles.avatarBox, avatar === item && styles.selectedAvatarBox]}
                  onPress={() => setAvatar(item)}
                >
                  <Text style={styles.avatarEmoji}>{item}</Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* Input Pseudo */}
            <Text style={styles.label}>Votre Pseudonyme :</Text>
            <TextInput
              style={styles.input}
              placeholder="Entrer votre pseudo"
              placeholderTextColor="#555"
              value={pseudo}
              onChangeText={setPseudo}
              maxLength={15}
            />

            {/* Bouton de validation */}
            <TouchableOpacity style={styles.goldButton} onPress={handleValidation}>
              <Text style={styles.goldButtonText}>ENTRER DANS L'EMPIRE</Text>
            </TouchableOpacity>
          </View>

        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Palette.background,
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  headerContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  brandTitle: {
    fontSize: 42,
    fontWeight: '900',
    color: Palette.textPrimary,
    letterSpacing: 6,
  },
  brandSubtitle: {
    fontSize: 14,
    fontWeight: '600',
    color: Palette.roseGold,
    letterSpacing: 8,
    marginTop: -4,
  },
  goldLine: {
    width: 60,
    height: 2,
    backgroundColor: Palette.accent,
    marginTop: 15,
  },
  card: {
    backgroundColor: Palette.surface,
    width: '100%',
    borderRadius: 24,
    padding: 24,
    borderWidth: 1,
    borderColor: Palette.border,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: Palette.textPrimary,
    marginBottom: 8,
    textAlign: 'center',
  },
  description: {
    fontSize: 14,
    color: Palette.textSecondary,
    textAlign: 'center',
    marginBottom: 25,
    lineHeight: 20,
  },
  label: {
    color: Palette.roseGold,
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1.5,
    marginBottom: 10,
    marginTop: 10,
  },
  avatarGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  avatarBox: {
    width: '30%',
    aspectRatio: 1,
    backgroundColor: Palette.background,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Palette.border,
  },
  selectedAvatarBox: {
    borderColor: Palette.roseGold,
    backgroundColor: '#221918', // Légère lueur rose gold en fond
    borderWidth: 2,
  },
  avatarEmoji: {
    fontSize: 32,
  },
  input: {
    backgroundColor: Palette.background,
    color: Palette.textPrimary,
    borderRadius: 14,
    padding: 16,
    fontSize: 16,
    borderWidth: 1,
    borderColor: Palette.border,
    marginBottom: 30,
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