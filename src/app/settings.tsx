import Constants from 'expo-constants';
import { StyleSheet, Text, View } from 'react-native';

// The version comes from app.json ("expo.version"), so it stays in sync with the app.
const version = Constants.expoConfig?.version ?? '';

export default function SettingsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>バージョン {version}</Text>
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
  text: {
    fontSize: 16,
  },
});
