
import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  StyleSheet,
  SafeAreaView,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";

const COLORS = {
  navy: "#142C50",
  navyLight: "#203D65",
  red: "#A92332",
  gold: "#C5A15B",
  ivory: "#F1EBDD",
  paper: "#FAF7EF",
  muted: "#817967",
  white: "#FFFFFF",
};

const sections = [
  { title: "Oração", subtitle: "Elevar a alma a Deus", symbol: "✧", color: COLORS.navy },
  { title: "Evangelho", subtitle: "A Palavra de cada dia", symbol: "✝", color: COLORS.red },
  { title: "Formação", subtitle: "Conhecer para amar", symbol: "❖", color: "#75603C" },
  { title: "Espiritualidade", subtitle: "Caminho de santidade", symbol: "✺", color: "#365B55" },
];

const menuItems = ["Início", "Oração", "Evangelho", "Formação", "Agenda"];

function OrnamentalLine() {
  return (
    <View style={styles.ornament}>
      <View style={styles.ornamentLine} />
      <Text style={styles.ornamentSymbol}>✦</Text>
      <View style={styles.ornamentLine} />
    </View>
  );
}

function Header() {
  return (
    <LinearGradient
      colors={["#0D203C", COLORS.navy, "#1D385D"]}
      style={styles.header}
    >
      <View style={styles.headerTop}>
        <Text style={styles.brandSmall}>CAMINHO DE FÉ</Text>
        <Text style={styles.headerMark}>✦</Text>
      </View>

      <View style={styles.headerContent}>
        <View style={styles.emblemFrame}>
          <View style={styles.emblemInner}>
            <Text style={styles.emblemStar}>✧</Text>
            <Text style={styles.emblemText}>BRASÃO</Text>
            <Text style={styles.emblemText}>OFICIAL</Text>
            <Text style={styles.emblemStar}>✧</Text>
          </View>
        </View>

        <Text style={styles.headerEyebrow}>UMA JORNADA DE FÉ</Text>
        <Text style={styles.headerTitle}>Caminho de Fé</Text>
        <OrnamentalLine />
        <Text style={styles.headerDescription}>
          Na oração, na formação e na devoção mariana,
          caminhemos juntos ao encontro de Cristo.
        </Text>
      </View>

      <View style={styles.headerBottom}>
        <Text style={styles.headerMotto}>AD JESUM PER MARIAM</Text>
      </View>
    </LinearGradient>
  );
}

function SectionTile({ item, onPress }) {
  return (
    <TouchableOpacity
      activeOpacity={0.82}
      onPress={onPress}
      style={styles.tile}
    >
      <View style={[styles.tileAccent, { backgroundColor: item.color }]} />
      <View style={styles.tileSymbol}>
        <Text style={[styles.tileSymbolText, { color: item.color }]}>
          {item.symbol}
        </Text>
      </View>
      <View style={styles.tileText}>
        <Text style={styles.tileTitle}>{item.title}</Text>
        <Text style={styles.tileSubtitle}>{item.subtitle}</Text>
      </View>
      <Text style={styles.tileArrow}>›</Text>
    </TouchableOpacity>
  );
}

function DailyWord() {
  return (
    <View style={styles.dailyCard}>
      <LinearGradient
        colors={["#8D202C", "#651B29"]}
        style={styles.dailyTop}
      >
        <Text style={styles.dailyEyebrow}>PARA MEDITAR</Text>
        <Text style={styles.dailyTitle}>A Palavra de Deus</Text>
        <Text style={styles.dailyReference}>EVANGELHO DO DIA</Text>
      </LinearGradient>

      <View style={styles.dailyBody}>
        <Text style={styles.dailyQuote}>
          "Permanecei no meu amor."
        </Text>
        <Text style={styles.dailyCitation}>João 15, 9</Text>
        <TouchableOpacity style={styles.readButton}>
          <Text style={styles.readButtonText}>LER MEDITAÇÃO  →</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

function BottomNavigation({ active, onChange }) {
  return (
    <View style={styles.bottomNav}>
      {menuItems.map((item, index) => {
        const selected = active === item;
        const symbols = ["⌂", "✧", "✝", "❖", "▦"];

        return (
          <TouchableOpacity
            key={item}
            style={styles.navItem}
            onPress={() => onChange(item)}
            activeOpacity={0.7}
          >
            <Text style={[
              styles.navSymbol,
              selected && styles.navSelected,
            ]}>
              {symbols[index]}
            </Text>
            <Text style={[
              styles.navLabel,
              selected && styles.navSelected,
            ]}>
              {item}
            </Text>
            {selected && <View style={styles.navIndicator} />}
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

export default function App() {
  const [active, setActive] = useState("Início");

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor="#0D203C" />

      <View style={styles.container}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          <Header />

          <View style={styles.mainContent}>
            <View style={styles.welcomeRow}>
              <View>
                <Text style={styles.sectionEyebrow}>BEM-VINDO</Text>
                <Text style={styles.sectionHeading}>Alimenta a tua fé.</Text>
              </View>
              <Text style={styles.welcomeDecoration}>✧</Text>
            </View>

            <View style={styles.tiles}>
              {sections.map((item) => (
                <SectionTile
                  key={item.title}
                  item={item}
                  onPress={() => setActive(item.title)}
                />
              ))}
            </View>

            <DailyWord />

            <View style={styles.quoteSection}>
              <Text style={styles.quoteDecoration}>❝</Text>
              <Text style={styles.quoteText}>
                A verdadeira grandeza da alma está em amar a Deus
                e procurar fazer a Sua vontade.
              </Text>
              <OrnamentalLine />
              <Text style={styles.quoteCaption}>UM CAMINHO DE ORAÇÃO E DE FÉ</Text>
            </View>

            <View style={styles.footer}>
              <Text style={styles.footerTitle}>CAMINHO DE FÉ</Text>
              <Text style={styles.footerText}>
                Fé · Beleza · Devoção · Formação
              </Text>
              <Text style={styles.footerNote}>
                Projeto independente. Identidade institucional sujeita a autorização.
              </Text>
            </View>
          </View>
        </ScrollView>

        <BottomNavigation active={active} onChange={setActive} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: COLORS.navy,
  },
  container: {
    flex: 1,
    backgroundColor: COLORS.paper,
  },
  scrollContent: {
    paddingBottom: 24,
  },
  header: {
    paddingHorizontal: 25,
    paddingTop: 22,
    paddingBottom: 30,
    borderBottomWidth: 3,
    borderBottomColor: COLORS.gold,
  },
  headerTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "rgba(197,161,91,0.35)",
    paddingBottom: 13,
  },
  brandSmall: {
    color: COLORS.gold,
    fontSize: 11,
    letterSpacing: 3,
    fontWeight: "700",
  },
  headerMark: {
    color: COLORS.gold,
    fontSize: 20,
  },
  headerContent: {
    alignItems: "center",
    paddingTop: 25,
  },
  emblemFrame: {
    width: 126,
    height: 154,
    borderWidth: 2,
    borderColor: COLORS.gold,
    borderRadius: 62,
    padding: 6,
    marginBottom: 24,
  },
  emblemInner: {
    flex: 1,
    borderWidth: 1,
    borderColor: "rgba(197,161,91,0.65)",
    borderRadius: 56,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(255,255,255,0.035)",
  },
  emblemStar: {
    color: COLORS.gold,
    fontSize: 19,
  },
  emblemText: {
    color: COLORS.ivory,
    fontSize: 10,
    letterSpacing: 2,
    fontWeight: "700",
    marginTop: 4,
  },
  headerEyebrow: {
    color: COLORS.gold,
    letterSpacing: 3,
    fontSize: 10,
    marginBottom: 8,
  },
  headerTitle: {
    color: COLORS.ivory,
    fontSize: 37,
    fontFamily: "Georgia",
    textAlign: "center",
  },
  ornament: {
    flexDirection: "row",
    alignItems: "center",
    width: 190,
    marginVertical: 15,
    gap: 10,
  },
  ornamentLine: {
    height: 1,
    flex: 1,
    backgroundColor: COLORS.gold,
    opacity: 0.7,
  },
  ornamentSymbol: {
    color: COLORS.gold,
    fontSize: 14,
  },
  headerDescription: {
    color: "#E5DFD1",
    fontSize: 14,
    lineHeight: 23,
    textAlign: "center",
    maxWidth: 300,
  },
  headerBottom: {
    alignItems: "center",
    marginTop: 25,
  },
  headerMotto: {
    color: COLORS.gold,
    fontSize: 9,
    letterSpacing: 3,
  },
  mainContent: {
    paddingHorizontal: 21,
    paddingTop: 28,
  },
  welcomeRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 18,
  },
  sectionEyebrow: {
    color: COLORS.red,
    fontSize: 10,
    letterSpacing: 2,
    fontWeight: "700",
  },
  sectionHeading: {
    color: COLORS.navy,
    fontSize: 25,
    fontFamily: "Georgia",
    marginTop: 5,
  },
  welcomeDecoration: {
    color: COLORS.gold,
    fontSize: 35,
  },
  tiles: {
    gap: 10,
  },
  tile: {
    minHeight: 78,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: "#E5DDCC",
    flexDirection: "row",
    alignItems: "center",
    overflow: "hidden",
  },
  tileAccent: {
    width: 4,
    alignSelf: "stretch",
  },
  tileSymbol: {
    width: 55,
    alignItems: "center",
  },
  tileSymbolText: {
    fontSize: 27,
  },
  tileText: {
    flex: 1,
    paddingVertical: 14,
  },
  tileTitle: {
    color: COLORS.navy,
    fontSize: 17,
    fontFamily: "Georgia",
  },
  tileSubtitle: {
    color: COLORS.muted,
    fontSize: 11,
    marginTop: 4,
  },
  tileArrow: {
    color: COLORS.gold,
    fontSize: 28,
    paddingHorizontal: 17,
  },
  dailyCard: {
    marginTop: 30,
    borderWidth: 1,
    borderColor: COLORS.gold,
  },
  dailyTop: {
    padding: 20,
  },
  dailyEyebrow: {
    color: "#E9CB91",
    fontSize: 9,
    letterSpacing: 3,
  },
  dailyTitle: {
    color: COLORS.white,
    fontSize: 23,
    fontFamily: "Georgia",
    marginTop: 7,
  },
  dailyReference: {
    color: "#E9CB91",
    fontSize: 9,
    letterSpacing: 2,
    marginTop: 10,
  },
  dailyBody: {
    backgroundColor: COLORS.ivory,
    padding: 20,
  },
  dailyQuote: {
    color: COLORS.navy,
    fontSize: 21,
    fontFamily: "Georgia",
    fontStyle: "italic",
  },
  dailyCitation: {
    color: COLORS.muted,
    fontSize: 12,
    marginTop: 9,
  },
  readButton: {
    alignSelf: "flex-start",
    marginTop: 18,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.red,
    paddingBottom: 5,
  },
  readButtonText: {
    color: COLORS.red,
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 1,
  },
  quoteSection: {
    paddingVertical: 35,
    alignItems: "center",
  },
  quoteDecoration: {
    color: COLORS.gold,
    fontSize: 40,
  },
  quoteText: {
    color: COLORS.navy,
    fontSize: 19,
    lineHeight: 29,
    textAlign: "center",
    fontFamily: "Georgia",
    fontStyle: "italic",
    paddingHorizontal: 12,
  },
  quoteCaption: {
    color: COLORS.muted,
    fontSize: 9,
    letterSpacing: 2,
  },
  footer: {
    borderTopWidth: 1,
    borderTopColor: "#DED5C3",
    paddingTop: 20,
    alignItems: "center",
  },
  footerTitle: {
    color: COLORS.navy,
    fontFamily: "Georgia",
    fontSize: 15,
    letterSpacing: 2,
  },
  footerText: {
    color: COLORS.muted,
    fontSize: 11,
    marginTop: 7,
  },
  footerNote: {
    color: COLORS.muted,
    fontSize: 9,
    textAlign: "center",
    marginTop: 12,
  },
  bottomNav: {
    height: 68,
    backgroundColor: COLORS.navy,
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    borderTopWidth: 2,
    borderTopColor: COLORS.gold,
  },
  navItem: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    height: "100%",
    gap: 3,
  },
  navSymbol: {
    color: "#B7B8B8",
    fontSize: 19,
  },
  navLabel: {
    color: "#B7B8B8",
    fontSize: 9,
  },
  navSelected: {
    color: COLORS.gold,
  },
  navIndicator: {
    position: "absolute",
    top: 0,
    width: 22,
    height: 2,
    backgroundColor: COLORS.gold,
  },
});
