import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { FlatList, Image, StyleSheet } from 'react-native';

const produk = [
  { id: '1', nama: 'Indomie Goreng', harga: 'Rp 3.500' },
  { id: '2', nama: 'Aqua Botol 600ml', harga: 'Rp 5.000' },
  { id: '3', nama: 'Teh Pucuk Harum', harga: 'Rp 4.500' },
  { id: '4', nama: 'Chitato 75gr', harga: 'Rp 10.000' },
  { id: '5', nama: 'Kopi Kapal Api', harga: 'Rp 2.000' },
  { id: '5', nama: 'Kopi indocafe', harga: 'Rp 3.000' },
];

export default function ExploreScreen() {
  return (
    <ThemedView style={styles.container}>
      {/* Foto Warung di atas */}
      <Image
        source={require('@/assets/images/warung.jpg')}
        style={styles.headerImage}
        resizeMode="cover"
      />

      {/* Judul */}
      <ThemedText type="title" style={styles.title}>
        Daftar Produk
      </ThemedText>

      {/* List Produk */}
      <FlatList
        data={produk}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ThemedView style={styles.itemBox}>
            <ThemedText type="defaultSemiBold">{item.nama}</ThemedText>
            <ThemedText style={styles.harga}>{item.harga}</ThemedText>
          </ThemedView>
        )}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  headerImage: {
    width: '100%',
    height: 200,
  },
  title: {
    marginTop: 12,
    marginLeft: 16,
    fontSize: 20,
  },
  itemBox: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 16,
    marginHorizontal: 12,
    marginVertical: 6,
    backgroundColor: '#f2f2f2',
    borderRadius: 8,
  },
  harga: {
    color: '#1E90FF',
    fontWeight: 'bold',
  },
});
