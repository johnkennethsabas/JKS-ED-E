import { useRouter } from 'expo-router';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { auth, db } from '../../firebase';

export default function PartsList() {
  const [parts, setParts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  const [totalCost, setTotalCost] = useState(0);
  const router = useRouter();

  useEffect(() => {
    const fetchParts = async () => {
      setLoading(true);
      setErrorMsg('');
      try {
        const user = auth.currentUser;
        if (!user) {
          setErrorMsg('User not logged in.');
          setParts([]);
          setLoading(false);
          return;
        }
        const q = query(collection(db, 'parts'), where('userId', '==', user.uid));
        const snapshot = await getDocs(q);
        const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setParts(data);

        // ✅ Calculate total expenses
        const total = data.reduce((sum, item) => sum + (item.cost || 0), 0);
        setTotalCost(total);
      } catch (error) {
        setErrorMsg('Failed to load parts.');
      } finally {
        setLoading(false);
      }
    };
    fetchParts();
  }, []);

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.item}
      activeOpacity={0.7}
      onPress={() => router.push({ pathname: '/parts/edit', params: { id: item.id } })}
    >
      <Text style={styles.title}>{item.partName}</Text>
      {item.maintenanceDate ? (
        <Text style={styles.detail}>Maintenance: {item.maintenanceDate}</Text>
      ) : null}
      {item.cost ? (
        <Text style={styles.detail}>Cost: ₱{item.cost}</Text>
      ) : null}
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.homeButton} onPress={() => router.push('/home1')}>
        <Text style={styles.homeButtonText}>◀ Back</Text>
      </TouchableOpacity>

      <Text style={styles.heading}>My Vehicle Parts</Text>

      {loading ? (
        <ActivityIndicator size="large" color="#ff0000" style={styles.loading} />
      ) : errorMsg ? (
        <Text style={styles.error}>{errorMsg}</Text>
      ) : parts.length === 0 ? (
        <Text style={styles.emptyText}>No parts added yet. Start tracking your car!</Text>
      ) : (
        <>
          <FlatList
            data={parts}
            keyExtractor={(item) => item.id}
            renderItem={renderItem}
            contentContainerStyle={{ paddingBottom: 80 }}
          />
          {/* ✅ Total expenses */}
          <View style={styles.totalContainer}>
            <Text style={styles.totalText}>Total Expenses: ₱{totalCost}</Text>
          </View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0b0b0b', // Ferrari black
    padding: 20,
    paddingTop: 40,
  },
  heading: {
    fontSize: 28,
    fontWeight: '700',
    color: '#ff0000', // Ferrari red
    marginBottom: 20,
    textAlign: 'center',
  },
  item: {
    backgroundColor: '#1a1a1a',
    padding: 20,
    marginBottom: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#ffd700', // Ferrari yellow border
    shadowColor: '#ff0000',
    shadowOpacity: 0.4,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    color: '#ffd700', // Ferrari yellow
  },
  detail: {
    fontSize: 14,
    color: '#ff0000', // Ferrari red
    marginTop: 6,
  },
  loading: {
    marginTop: 40,
  },
  error: {
    color: 'red',
    fontSize: 16,
    textAlign: 'center',
    marginTop: 30,
  },
  emptyText: {
    fontSize: 16,
    color: '#bbb',
    textAlign: 'center',
    marginTop: 30,
  },
  homeButton: {
    position: 'absolute',
    top: 10,
    left: 20,
    backgroundColor: '#ff0000',
    paddingVertical: 7,
    paddingHorizontal: 14,
    borderRadius: 20,
    elevation: 2,
  },
  homeButtonText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#ffd700',
  },
  totalContainer: {
    padding: 14,
    backgroundColor: '#1a1a1a',
    borderTopWidth: 1,
    borderColor: '#ffd700',
    alignItems: 'center',
    borderRadius: 8,
    marginTop: 12,
  },
  totalText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#ffd700',
  },
});
