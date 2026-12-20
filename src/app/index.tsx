import { Link } from 'expo-router';
import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

function formatDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export default function HomeScreen() {
  // Computed after mount so the web static export shows the viewer's date, not the build date.
  const [today, setToday] = useState<string | null>(null);

  useEffect(() => {
    setToday(formatDate(new Date()));
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>AI Hub Sample</Text>
      <Text style={styles.date}>{today ?? ''}</Text>
      <Link href="/settings" style={styles.link}>
        設定
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
  },
  date: {
    marginTop: 8,
    fontSize: 16,
    color: '#555',
  },
  link: {
    marginTop: 24,
    fontSize: 16,
    color: '#1a73e8',
  },
});
