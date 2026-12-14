
import { StyleSheet, Text, View } from 'react-native';

export default function AboutTab() {
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>
          About This App
        </Text>

        <Text style={styles.description}>
          Built for Mobile Application Development
        </Text>

        <Text style={styles.description}>
          Lab 6. Demonstrates local notifications
          and Expo Router tab navigation.
        </Text>

        <View style={styles.space} />

        <Text style={styles.description}>
          Developed with React Native and Expo.
        </Text>

        <Text style={styles.description}>
          Created by [Enter Your Name].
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
    padding: 25,
  },

  content: {
    alignItems: 'center',
  },

  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#222222',
    marginBottom: 20,
  },

  description: {
    fontSize: 14,
    color: '#666666',
    textAlign: 'center',
    lineHeight: 22,
  },

  space: {
    height: 25,
  },
});
