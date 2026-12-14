
import { StyleSheet, Text, View } from 'react-native';

export default function TipsTab() {
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>
          Why Hydrate? 🌊
        </Text>

        <Text style={styles.tip}>
          Boosts skin health and beauty
        </Text>

        <Text style={styles.tip}>
          Regulates body temperature
        </Text>

        <Text style={styles.tip}>
          Flushes body waste
        </Text>

        <Text style={styles.tip}>
          Maintains blood pressure
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F1F1',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  content: {
    alignItems: 'center',
  },

  title: {
    color: '#0EA5E9',
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
  },

  tip: {
    color: '#555555',
    fontSize: 16,
    marginBottom: 12,
    textAlign: 'center',
  },
});
