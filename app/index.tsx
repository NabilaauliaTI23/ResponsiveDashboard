import {
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
// Import library icon
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons";

// A. Menambah breakpoint baru
const BREAKPOINTS = {
  tablet: 768,
  largeTablet: 1024, // <--- BREAKPOINT BARU
};

// B. Memperbarui data card dengan icon
const featureCards = [
  {
    title: "Dashboard",
    description: "Ringkasan singkat performa bisnis Anda.",
    iconName: "view-dashboard-outline", // Icon
  },
  {
    title: "Calendar",
    description: "Atur jadwal meeting dan to-do secara terstruktur.",
    iconName: "calendar-month-outline", // Icon
  },
  {
    title: "Tasks",
    description: "Lacak progres tugas tim secara real-time.",
    iconName: "checkbox-marked-circle-outline", // Icon
  },
  {
    title: "Messages",
    description: "Komunikasi cepat antar anggota tim.",
    iconName: "message-processing-outline", // Icon
  },
];

export default function HomeScreen() {
  // Mengambil width dan height untuk orientation-aware layout
  const { width, height } = useWindowDimensions();

  // A. Logika Breakpoints
  const isLargeTablet = width >= BREAKPOINTS.largeTablet;
  const isTabletOrLarger = width >= BREAKPOINTS.tablet;

  // C. Logika Orientation-Aware
  const isLandscape = width > height;

  // B. Ukuran Icon Responsif
  // Ukuran icon akan berbeda tergantung layout
  const iconSize = isLargeTablet ? 48 : isTabletOrLarger ? 36 : 28;

  // Teks Overline untuk indikasi visual layout saat ini
  const layoutType = isLargeTablet
    ? "Large Tablet"
    : isTabletOrLarger
    ? "Tablet"
    : "Mobile";
  const orientationType = isLandscape ? "Landscape" : "Portrait";

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={[
          styles.container,
          // A. Menerapkan style Large Tablet
          isLargeTablet
            ? styles.containerLargeTablet
            : isTabletOrLarger
            ? styles.containerTablet
            : styles.containerMobile,
        ]}
      >
        <View
          style={[
            styles.hero,
            isTabletOrLarger ? styles.heroTablet : styles.heroMobile,
            // C. Style override jika Landscape (contoh: margin/padding)
            isLandscape && styles.heroLandscapeOverride,
          ]}
        >
          <Text style={styles.overline}>
            {layoutType} ({orientationType}) View
          </Text>
          <Text style={styles.title}>Dashboard Responsive</Text>
          <Text style={styles.subtitle}>
            Contoh layout yang otomatis menyesuaikan tampilan large tablet,
            tablet & ponsel.
          </Text>
        </View>

        <View
          style={[
            styles.cardGrid,
            // A. Menerapkan style Large Tablet Grid
            isLargeTablet
              ? styles.cardGridLargeTablet
              : isTabletOrLarger
              ? styles.cardGridTablet
              : styles.cardGridMobile,
          ]}
        >
          {featureCards.map((card) => (
            <View
              key={card.title}
              style={[
                styles.card,
                // A. Menerapkan style Large Tablet Card
                isLargeTablet
                  ? styles.cardLargeTablet
                  : isTabletOrLarger
                  ? styles.cardTablet
                  : styles.cardMobile,
              ]}
            >
              {/* B. Icon dan Ukuran Responsif */}
              <MaterialCommunityIcons
                name={card.iconName}
                size={iconSize}
                color="#8AB4FF"
                style={styles.cardIcon}
              />

              <Text style={styles.cardTitle}>{card.title}</Text>
              <Text style={styles.cardDesc}>{card.description}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#0B1120",
  },
  container: {
    flexGrow: 1,
    gap: 24,
    paddingHorizontal: 24,
    paddingVertical: 32,
  },
  containerMobile: {
    alignItems: "stretch",
  },
  containerTablet: {
    maxWidth: 960,
    alignSelf: "center",
  },
  // A. Container Style untuk Large Tablet (Lebih lebar)
  containerLargeTablet: {
    maxWidth: 1200,
    alignSelf: "center",
    paddingHorizontal: 40,
  },

  // Hero Styles
  hero: {
    borderRadius: 24,
    padding: 24,
    backgroundColor: "#111C33",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.07)",
  },
  heroMobile: {
    alignItems: "flex-start",
  },
  heroTablet: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 24,
  },
  // C. Hero Override untuk Landscape
  heroLandscapeOverride: {
    paddingVertical: 18, // Sedikit kurangi padding vertikal saat landscape
  },
  overline: {
    color: "#8AB4FF",
    letterSpacing: 1,
    fontSize: 12,
    textTransform: "uppercase",
    marginBottom: 8,
  },
  title: {
    color: "#FFFFFF",
    fontSize: 28,
    fontWeight: "700",
  },
  subtitle: {
    color: "#B8C6E3",
    fontSize: 16,
    marginTop: 8,
  },

  // Card Grid Styles
  cardGrid: {
    flexWrap: "wrap",
  },
  cardGridMobile: {
    flexDirection: "column",
    gap: 12,
  },
  cardGridTablet: {
    flexDirection: "row",
    gap: 16,
    justifyContent: "space-between",
  },
  // A. Card Grid Style untuk Large Tablet (3 Kolom)
  cardGridLargeTablet: {
    flexDirection: "row",
    gap: 20, // Tambah gap sedikit
    // Catatan: justifyContent 'flex-start' akan menyisakan ruang di kanan jika card tidak penuh
    justifyContent: "space-between", // Ganti ke space-between untuk distribusi yang lebih baik
  },

  // Card Styles
  card: {
    flexGrow: 1,
    borderRadius: 20,
    padding: 20,
    backgroundColor: "#162544",
  },
  cardMobile: {
    width: "100%",
  },
  cardTablet: {
    width: "48%", // 2 kolom, mempertahankan gap 16
  },
  // A. Card Style untuk Large Tablet (3 Kolom)
  cardLargeTablet: {
    // Diperbaiki: Hanya menyertakan satu properti width
    // (100% - 2*20px gap) / 3 card = 33.33% - 13.33px per card.
    width: "31.5%", // Menggunakan nilai ini untuk 3 kolom dengan gap 20px
    marginBottom: 20, // Tambah margin bawah agar rapi
  },

  // B. Style Icon
  cardIcon: {
    marginBottom: 10,
  },
  cardTitle: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 6,
  },
  cardDesc: {
    color: "#B8C6E3",
    fontSize: 14,
    lineHeight: 20,
  },
});
