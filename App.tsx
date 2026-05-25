import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet,
  FlatList, Image, ActivityIndicator, Alert, Dimensions,
} from 'react-native';

const { width } = Dimensions.get('window');
const IMAGE_SIZE = (width - 48) / 2;

const STYLES = ['Abstract', 'Minimal', 'Dark Mode', 'Nature', 'Anime', '3D Render', 'Cyberpunk', 'Gradient', 'Space', 'Geometric'];

export default function HomeScreen() {
  const [prompt, setPrompt] = useState('');
  const [style, setStyle] = useState('Abstract');
  const [images, setImages] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  const generate = async () => {
    if (!prompt.trim()) { Alert.alert('Enter a prompt', 'Describe what you want the wallpaper to look like.'); return; }
    setLoading(true);
    // Replace with DALL-E / Replicate API call
    setTimeout(() => {
      setImages([...new Array(4)].map((_, i) => `https://picsum.photos/seed/${Date.now() + i}/512/1024`));
      setLoading(false);
    }, 2000);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>SYSmoAI Art</Text>
      <Text style={styles.subtitle}>AI Wallpaper Generator</Text>

      <TextInput
        style={styles.input}
        placeholder="Describe your wallpaper..."
        placeholderTextColor="#64748B"
        value={prompt}
        onChangeText={setPrompt}
        multiline
      />

      <FlatList
        horizontal
        data={STYLES}
        showsHorizontalScrollIndicator={false}
        style={{ maxHeight: 44, marginVertical: 12 }}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[styles.pill, item === style && styles.pillActive]}
            onPress={() => setStyle(item)}
          >
            <Text style={[styles.pillText, item === style && styles.pillTextActive]}>{item}</Text>
          </TouchableOpacity>
        )}
        keyExtractor={(i) => i}
      />

      <TouchableOpacity style={styles.generateBtn} onPress={generate} disabled={loading}>
        <Text style={styles.generateBtnText}>{loading ? 'Generating...' : '🎨 Generate'}</Text>
      </TouchableOpacity>

      {loading && <ActivityIndicator size="large" color="#38BDF8" style={{ marginTop: 20 }} />}

      <FlatList
        data={images}
        numColumns={2}
        keyExtractor={(uri, i) => i.toString()}
        contentContainerStyle={{ gap: 8 }}
        columnWrapperStyle={{ gap: 8 }}
        style={{ marginTop: 20 }}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.imageCard}>
            <Image source={{ uri: item }} style={styles.image} />
            <TouchableOpacity style={styles.downloadBtn}>
              <Text style={{ color: '#0F172A', fontWeight: '700', fontSize: 12 }}>Set Wallpaper</Text>
            </TouchableOpacity>
          </TouchableOpacity>
        )}
      />

      <Text style={styles.disclaimer}>
        Made with SYSmoAI · Powered by AI · Free wallpapers
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0F172A', padding: 16 },
  title: { color: '#F8FAFC', fontSize: 28, fontWeight: '800', textAlign: 'center' },
  subtitle: { color: '#64748B', fontSize: 15, textAlign: 'center', marginTop: 4, marginBottom: 20 },
  input: {
    backgroundColor: '#1E293B', color: '#F8FAFC', borderRadius: 14, padding: 16,
    fontSize: 16, borderWidth: 1, borderColor: '#334155', minHeight: 80, textAlignVertical: 'top',
  },
  pill: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, backgroundColor: '#1E293B', marginRight: 8 },
  pillActive: { backgroundColor: '#38BDF8' },
  pillText: { color: '#94A3B8', fontSize: 13, fontWeight: '600' },
  pillTextActive: { color: '#0F172A' },
  generateBtn: {
    backgroundColor: '#7C3AED', borderRadius: 14, padding: 18, alignItems: 'center', marginTop: 8,
  },
  generateBtnText: { color: '#FFF', fontSize: 18, fontWeight: '700' },
  imageCard: { borderRadius: 14, overflow: 'hidden', backgroundColor: '#1E293B', width: IMAGE_SIZE },
  image: { width: IMAGE_SIZE, height: IMAGE_SIZE * 2, resizeMode: 'cover' },
  downloadBtn: {
    position: 'absolute', bottom: 8, left: 8, right: 8,
    backgroundColor: '#38BDF8', borderRadius: 8, padding: 10, alignItems: 'center',
  },
  disclaimer: { color: '#475569', textAlign: 'center', marginTop: 20, fontSize: 12 },
});
