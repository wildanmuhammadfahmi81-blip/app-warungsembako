import { Image } from "expo-image";
import { FlatList, StyleSheet, View } from "react-native";

import { HelloWave } from "@/components/hello-wave";
import ParallaxScrollView from "@/components/parallax-scroll-view";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";

const sembakoItems = [
  { id: "1", name: "Beras 5kg", price: "Rp 65.000", image: require("@/assets/images/beras.jpg") },
  { id: "2", name: "Minyak Goreng 1L", price: "Rp 18.000", image: require("@/assets/images/minyak.jpg") },
  { id: "3", name: "Telur 1kg", price: "Rp 28.000", image: require("@/assets/images/telur.jpg") },
  { id: "4", name: "Gula Pasir 1kg", price: "Rp 15.000", image: require("@/assets/images/gula.jpg") },
  { id: "5", name: "Kopi Sachet", price: "Rp 2.500", image: require("@/assets/images/kopi.jpg") },
];

export default function HomeScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: "#000000", dark: "#1D3D47" }}
      headerImage={
        <Image
          source={require("@/assets/images/warung.jpg")}
          style={styles.headerImage}
        />
      }
    >
      {/* Judul */}
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Warung Sembako Madura</ThemedText>
        <HelloWave />
      </ThemedView>

      {/* Deskripsi Ringkas */}
      <ThemedView style={styles.descriptionContainer}>
        <ThemedText type="default">
          Warung Sembako Madura menyediakan kebutuhan pokok sehari-hari dengan harga terjangkau dan kualitas terjamin. 
          Temukan beras, minyak goreng, gula, telur, kopi sachet, dan masih banyak lagi all in one untuk belanja harian maupun stok mingguan. 
          Pelayanan ramah, suasana bersih, dan belanja cepat membuat setiap kunjungan nyaman dan praktis.
        </ThemedText>
      </ThemedView>

      {/* Daftar Barang */}
      <ThemedView style={{ marginTop: 16 }}>
        <ThemedText type="subtitle" style={{ marginBottom: 10 }}>
          Produk Sembako
        </ThemedText>

        <FlatList
          data={sembakoItems}
          numColumns={2}
          columnWrapperStyle={{ justifyContent: "space-between" }}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Image source={item.image} style={styles.cardImage} />
              <ThemedText type="defaultSemiBold">{item.name}</ThemedText>
              <ThemedText style={{ color: "#1E90FF", fontWeight: "bold" }}>
                {item.price}
              </ThemedText>
            </View>
          )}
        />
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  headerImage: {
    width: "100%",
    height: 220,
    resizeMode: "cover",
  },
  titleContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 16,
    marginBottom: 16,
  },
  descriptionContainer: {
    paddingHorizontal: 16,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 10,
    marginBottom: 16,
    width: "48%",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
  },
  cardImage: {
    width: "100%",
    height: 100,
    borderRadius: 8,
    marginBottom: 8,
  },
});
