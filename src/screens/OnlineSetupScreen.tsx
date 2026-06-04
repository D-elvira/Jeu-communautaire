// src/screens/OnlineSetupScreen.tsx
import React, { useState, useRef, useEffect } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  SafeAreaView, 
  TouchableOpacity, 
  ActivityIndicator,
  Alert,
  Platform
} from 'react-native';
import { request, PERMISSIONS, RESULTS } from 'react-native-permissions';
import DocumentPicker from 'react-native-document-picker';
import { launchImageLibrary } from 'react-native-image-picker';

// Palette Graphique Luxe & High-Tech DD's Quiz
const Palette = {
  bg: '#0A0A0B',
  cardBg: '#131316',
  border: '#1F1F24',
  roseGold: '#D7BFB1',
  textPrimary: '#FFFFFF',
  textSecondary: '#8A8A90',
  error: '#FF3B30',
  success: '#4CD964'
};

export default function OnlineSetupScreen({ navigation }: any) {
  const [loading, setLoading] = useState(false);
  const [selectedFile, setSelectedFile] = useState<any>(null);
  
  // États pour la simulation de l'enregistrement Audio
  const [isRecording, setIsRecording] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const timerRef = useRef<any>(null);

  // Nettoyage du timer si on quitte l'écran
  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  // Formatage du temps (00:00)
  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60).toString().padStart(2, '0');
    const s = (secs % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  // --- GESTION DES PERMISSIONS ---
  const checkAndRequestPermission = async (permissionType: any) => {
    const result = await request(permissionType);
    return result === RESULTS.GRANTED;
  };

  // --- IMPORTATION PDF ---
  const pickPDFDocument = async () => {
    try {
      setLoading(true);
      const res = await DocumentPicker.pickSingle({
        type: [DocumentPicker.types.pdf],
      });
      setSelectedFile({ name: res.name, type: 'PDF', uri: res.uri });
      Alert.alert("Succès", `Document "${res.name}" importé avec succès !`);
    } catch (err) {
      if (!DocumentPicker.isCancel(err)) {
        Alert.alert("Erreur", "Impossible de récupérer le document.");
      }
    } finally {
      setLoading(false);
    }
  };

  // --- IMPORTATION PHOTO (GALERIE) ---
  const pickPhotoFromGallery = async () => {
    const permission = Platform.OS === 'ios' ? PERMISSIONS.IOS.PHOTO_LIBRARY : PERMISSIONS.ANDROID.READ_EXTERNAL_STORAGE;
    const hasPermission = await checkAndRequestPermission(permission);
    
    if (!hasPermission && Platform.OS === 'android' && Platform.Version >= 33) {
      // Géré en interne par launchImageLibrary sur Android 13+
    }

    launchImageLibrary({ mediaType: 'photo', quality: 1 }, (response) => {
      if (response.didCancel) return;
      if (response.errorMessage) {
        Alert.alert("Erreur", response.errorMessage);
      } else if (response.assets && response.assets[0]) {
        const file = response.assets[0];
        setSelectedFile({ name: file.fileName || 'image.jpg', type: 'PHOTO', uri: file.uri });
        Alert.alert("Succès", "Photo sélectionnée avec succès !");
      }
    });
  };

  // --- SIMULATION ENREGISTREMENT VOICE ---
  const onStartRecord = () => {
    setIsRecording(true);
    setSeconds(0);
    timerRef.current = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);
  };

  const onStopRecord = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setIsRecording(false);
    
    const durationLabel = formatTime(seconds);
    setSelectedFile({ 
      name: `Audio_IA_${durationLabel.replace(':', 'm')}.mp3`, 
      type: 'VOICE', 
      uri: `file://tmp/simulated_audio_${Date.now()}.mp3` 
    });
    Alert.alert("Succès", "Enregistrement vocal simulé avec succès pour l'IA !");
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.brandTitle}>SALON IA GÉNÉRATIVE</Text>
        <Text style={styles.mainSubtitle}>INGESTION DES DOCUMENTS SOURCE DU DUEL</Text>
      </View>

      <View style={styles.content}>
        {loading ? (
          <ActivityIndicator size="large" color={Palette.roseGold} style={{ flex: 1 }} />
        ) : (
          <View style={styles.optionsContainer}>
            
            {/* OPTION 1: DOCUMENT PDF */}
            <TouchableOpacity style={styles.mediaCard} onPress={pickPDFDocument}>
              <View style={styles.iconCircle}><Text style={styles.iconText}>📄</Text></View>
              <View style={styles.textSpace}>
                <Text style={styles.cardTitle}>Importer un Document PDF</Text>
                <Text style={styles.cardDesc}>Cours, fiches de révision, résumés de cours...</Text>
              </View>
            </TouchableOpacity>

            {/* OPTION 2: COMPTE RENDU EN PHOTO */}
            <TouchableOpacity style={styles.mediaCard} onPress={pickPhotoFromGallery}>
              <View style={styles.iconCircle}><Text style={styles.iconText}>📸</Text></View>
              <View style={styles.textSpace}>
                <Text style={styles.cardTitle}>Capturer / Choisir une Photo</Text>
                <Text style={styles.cardDesc}>Prenez vos notes manuscrites ou tableaux en photo.</Text>
              </View>
            </TouchableOpacity>

            {/* OPTION 3: ESPACE ENREGISTREMENT VOICE */}
            <View style={[styles.mediaCard, styles.voiceCard]}>
              <View style={styles.voiceTopRow}>
                <View style={styles.iconCircle}><Text style={styles.iconText}>🎙️</Text></View>
                <View style={styles.textSpace}>
                  <Text style={styles.cardTitle}>Enregistrement Vocal Direct</Text>
                  <Text style={styles.cardDesc}>Expliquez votre thème à voix haute, l'IA écoute.</Text>
                </View>
              </View>

              {/* Zone Interactive Micro */}
              <View style={styles.recordingArea}>
                <Text style={[styles.timerText, isRecording && { color: Palette.error }]}>
                  {isRecording ? `🔴 ENREGISTREMENT : ${formatTime(seconds)}` : `Micro prêt : ${formatTime(seconds)}`}
                </Text>
                <TouchableOpacity 
                  style={[styles.micButton, isRecording ? styles.micActive : styles.micInactive]}
                  onPress={isRecording ? onStopRecord : onStartRecord}
                >
                  <Text style={styles.micButtonText}>{isRecording ? "S'ARRÊTER" : "PARLER NOW"}</Text>
                </TouchableOpacity>
              </View>
            </View>

          </View>
        )}

        {/* STATUS DU FICHIER CHARGÉ */}
        {selectedFile && (
          <View style={styles.statusBanner}>
            <Text style={styles.statusTitle}>🟢 SOURCE CHARGÉE AVEC SUCCÈS :</Text>
            <Text style={styles.statusName}>[{selectedFile.type}] {selectedFile.name}</Text>
          </View>
        )}
      </View>

      {/* BOUTON SUIVANT */}
      <View style={styles.footer}>
        <TouchableOpacity 
          style={[styles.launchButton, !selectedFile && styles.disabledButton]}
          disabled={!selectedFile}
          onPress={() => navigation.navigate('CoinFlipScreen')}
        >
          <Text style={styles.launchButtonText}>CRÉER LE DUEL SUPRÊME</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Palette.bg },
  header: { marginTop: 30, alignItems: 'center', paddingHorizontal: 24 },
  brandTitle: { color: Palette.roseGold, fontSize: 22, fontWeight: '900', letterSpacing: 4 },
  mainSubtitle: { color: Palette.textSecondary, fontSize: 10, fontWeight: '700', letterSpacing: 1.5, marginTop: 6, textAlign: 'center' },
  content: { flex: 1, paddingHorizontal: 20, justifyContent: 'center' },
  optionsContainer: { width: '100%' },
  mediaCard: { flexDirection: 'row', backgroundColor: Palette.cardBg, borderWidth: 1, borderColor: Palette.border, borderRadius: 12, padding: 16, marginVertical: 10, alignItems: 'center' },
  voiceCard: { flexDirection: 'column', alignItems: 'stretch' },
  voiceTopRow: { flexDirection: 'row', alignItems: 'center' },
  iconCircle: { width: 46, height: 46, borderRadius: 23, backgroundColor: '#1C1C21', justifyContent: 'center', alignItems: 'center' },
  iconText: { fontSize: 20 },
  textSpace: { flex: 1, marginLeft: 16 },
  cardTitle: { color: Palette.textPrimary, fontSize: 15, fontWeight: '700' },
  cardDesc: { color: Palette.textSecondary, fontSize: 12, marginTop: 4, lineHeight: 16 },
  recordingArea: { marginTop: 15, borderTopWidth: 1, borderColor: Palette.border, paddingTop: 15, alignItems: 'center' },
  timerText: { color: Palette.roseGold, fontSize: 13, fontWeight: '800', marginBottom: 10, letterSpacing: 1 },
  micButton: { paddingHorizontal: 30, paddingVertical: 12, borderRadius: 25, alignItems: 'center', justifyContent: 'center' },
  micInactive: { backgroundColor: 'transparent', borderWidth: 1.5, borderColor: Palette.roseGold },
  micActive: { backgroundColor: Palette.error },
  micButtonText: { color: Palette.textPrimary, fontSize: 12, fontWeight: '800', letterSpacing: 1.5 },
  statusBanner: { backgroundColor: 'rgba(76, 217, 100, 0.08)', borderWidth: 1, borderColor: Palette.success, borderRadius: 8, padding: 15, marginTop: 20 },
  statusTitle: { color: Palette.success, fontSize: 11, fontWeight: '900', letterSpacing: 1 },
  statusName: { color: Palette.textPrimary, fontSize: 13, marginTop: 4, fontWeight: '600' },
  footer: { paddingHorizontal: 20, paddingBottom: 30 },
  launchButton: { backgroundColor: 'transparent', borderWidth: 1.5, borderColor: Palette.roseGold, paddingVertical: 16, borderRadius: 8, alignItems: 'center' },
  disabledButton: { opacity: 0.3, borderColor: Palette.textSecondary },
  launchButtonText: { color: Palette.roseGold, fontSize: 13, fontWeight: '800', letterSpacing: 2 }
});