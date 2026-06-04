// src/screens/HomeScreen.tsx
import React, { useState, useEffect } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  TouchableOpacity, 
  SafeAreaView, 
  ScrollView 
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Palette } from '../theme/colors';

export default function HomeScreen({ navigation }: any) {
  const [profile, setProfile] = useState({ pseudo: '', avatar: '' });

  useEffect(() => {
    const getProfile = async () => {
      const pseudo = await AsyncStorage.getItem('@user_pseudo');
      const avatar = await AsyncStorage.getItem('@user_avatar');
      if (pseudo && avatar) {
        setProfile({ pseudo, avatar });
      }
    };
    getProfile();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        
        {/* Barre de profil Premium */}
        <View style={styles.header}>
          <View style={styles.profileInfo}>
            <View style={styles.avatarCircle}>
              <Text style={styles.avatarEmoji}>{profile.avatar}</Text>
            </View>
            <View>
              <Text style={styles.greeting}>Bienvenue,</Text>
              <Text style={styles.pseudo}>{profile.pseudo}</Text>
            </View>
          </View>
          <TouchableOpacity 
            style={styles.settingsButton} 
            onPress={() => navigation.replace('Onboarding')}
          >
            <Text style={{ fontSize: 18 }}>⚙️</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.mainTitle}>Votre Empire de Jeu</Text>

        {/* CARTE MODE EN LIGNE (L'IA et les salons) */}
        <TouchableOpacity 
          style={styles.mainCard}
          onPress={() => navigation.navigate('Online')}
        >
          <View style={styles.cardContent}>
            <View style={styles.iconContainer}>
              <Text style={styles.cardIcon}>🌐</Text>
            </View>
            <View style={styles.textContainer}>
              <Text style={styles.cardTitle}>MODE EN LIGNE</Text>
              <Text style={styles.cardDesc}>Créez un salon, invitez votre équipe et laissez l'IA transformer vos documents en quiz.</Text>
              <View style={styles.badge}>
                <Text style={styles.badgeText}>IA GÉNÉRATIVE</Text>
              </View>
            </View>
          </View>
        </TouchableOpacity>

        {/* CARTE MODE HORS LIGNE (Les thèmes prédéfinis) */}
<TouchableOpacity 
  style={[styles.mainCard, { borderColor: Palette.border }]}
  onPress={() => navigation.navigate('Offline')}
>
  <View style={styles.cardContent}>
    <View style={[styles.iconContainer, { backgroundColor: '#1C1C21' }]}>
      <Text style={styles.cardIcon}>🕹️</Text>
    </View>
    <View style={styles.textContainer}>
      <Text style={styles.cardTitle}>HORS-LIGNE</Text>
      <Text style={styles.cardDesc}>Entraînez-vous sur nos thèmes exclusifs (Gaming, Séries) sans connexion internet.</Text>
      
      {/* Utilisation directe des styles de base sans modification manuelle */}
      <View style={styles.badge}>
        <Text style={styles.badgeText}>CLASSIQUE</Text>
      </View>
    </View>
  </View>
</TouchableOpacity>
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
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 40,
    marginTop: 10,
  },
  profileInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: Palette.surface,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Palette.roseGold,
    marginRight: 15,
  },
  avatarEmoji: {
    fontSize: 30,
  },
  greeting: {
    color: Palette.textSecondary,
    fontSize: 14,
    fontWeight: '500',
  },
  pseudo: {
    color: Palette.textPrimary,
    fontSize: 20,
    fontWeight: '700',
  },
  settingsButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Palette.surface,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Palette.border,
  },
  mainTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: Palette.textPrimary,
    marginBottom: 30,
    letterSpacing: 1,
  },
  mainCard: {
    backgroundColor: Palette.surface,
    borderRadius: 24,
    padding: 24,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: Palette.roseGold + '40', // 40 = transparence pour plus de chic
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  iconContainer: {
    width: 50,
    height: 50,
    borderRadius: 15,
    backgroundColor: '#2A1F1E',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 20,
  },
  cardIcon: {
    fontSize: 24,
  },
  textContainer: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: Palette.roseGold,
    letterSpacing: 1.5,
    marginBottom: 8,
  },
  cardDesc: {
    fontSize: 14,
    color: Palette.textSecondary,
    lineHeight: 20,
    marginBottom: 15,
  },
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: Palette.roseGold,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '900',
    color: Palette.background,
    letterSpacing: 1,
  },
});