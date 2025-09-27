import { useRouter } from 'expo-router';
import { signOut } from 'firebase/auth';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { auth } from '../firebase';

export default function Home() {
  const router = useRouter();

  const handleLogout = async () => {
    await signOut(auth);
    router.replace('/login');
  };

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>Welcome to CarConnect 🏎️</Text>
        <Text style={styles.subtitle}>
          Manage your parts, maintenance, and expenses in one place
        </Text>

        <View style={styles.buttonGroup}>
          <TouchableOpacity
            style={styles.button}
            onPress={() => router.push('parts/list')}
          >
            <Text style={styles.buttonText}>🛠️ View Parts</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.button}
            onPress={() => router.push('parts/add')}
          >
            <Text style={styles.buttonText}>➕ Add Part</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.button}
            onPress={() => router.push('parts/list')}
          >
            <Text style={styles.buttonText}>📅 Maintenance Schedule</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.button}
            onPress={() => router.push('expenses/list')}
          >
            <Text style={styles.buttonText}>💰 Track Expenses</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
            <Text style={styles.logoutButtonText}>🚪 Logout</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0b0b0b', // Ferrari black
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
    color: '#ff0000', // Ferrari red
  },
  subtitle: {
    fontSize: 14,
    color: '#ffd700',
    marginBottom: 30,
    textAlign: 'center',
  },
  buttonGroup: {
    width: '100%',
    maxWidth: 320,
    alignItems: 'center',
    gap: 16,
  },
  button: {
    width: '100%',
    backgroundColor: '#1a1a1a',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ffd700', // Ferrari yellow border
    shadowColor: '#ff0000', // Ferrari red glow
    shadowOpacity: 0.4,
    shadowRadius: 6,
    elevation: 4,
  },
  buttonText: {
    fontSize: 18,
    color: '#ffd700', // Ferrari yellow text
    fontWeight: '600',
  },
  logoutButton: {
    width: '100%',
    backgroundColor: '#ff0000', // Ferrari red
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#ff0000',
    shadowOpacity: 0.4,
    shadowRadius: 6,
    elevation: 4,
    marginTop: 16,
  },
  logoutButtonText: {
    fontSize: 18,
    color: '#fff',
    fontWeight: '600',
  },
});
