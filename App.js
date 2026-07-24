import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View, Image } from "react-native";
//Declaramos una constante para traer la imagen localmente de la carpeta assets
const icon = require("./assets/juan-esteban.jpeg");

export default function App() {
  return (
    //Utilizamos la etiqueta de Image con el atributo de source para traer la constante declarada previamente
    <View style={styles.mainContainer}>
      <View style={styles.container}>
        <StatusBar style="auto" />
        <View style={styles.avatarWrapper}>
          <Image source={icon} style={styles.avatarImage} />
        </View>
        <Text style={styles.mainTitle}>Juan Esteban Rubio Castaño</Text>

        <View style={styles.skillsContainer}>
          <Text style={styles.skillsTitles}>Ingeniero Informático</Text>
        </View>

        <View>
          <Text style={styles.skillSubtitles}>HTML</Text>
          <Text style={styles.skillSubtitles}>CSS</Text>
          <Text style={styles.skillSubtitles}>Redes</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: "#f2f5f7", //Fondo general
    alignItems: "center",
    justifyContent: "center",
  },
  container: {
    width: "90%",
    height: "80%",
    backgroundColor: "#fff", //Fondo de la Carta
    borderRadius: 70,
    alignItems: "center",
    padding: 12,
    elevation: 8, //Opción de sombra para android
  },

  avatarWrapper: {
    width: "80%",
    height: "50%",
    overflow: "hidden",
    margin: 12,
  },

  avatarImage: {
    width: "100%",
    height: "100%",
    borderRadius: 9,
    elevation: 9,
    resizeMode: "cover",
  },

  mainTitle: {
    color: "#050",
    fontSize: 24,
    textAlign: "center",
    fontWeight: "700",
  },

  skillsTitles: {
    fontWeight: "700",
  },

  skillSubtitles: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    backgroundColor: "#eef6ff",
    color: "#0b3d91",
    fontWeight: "600",
    borderRadius: 12,
    marginVertical: 6,
    textAlign: "center",
    fontSize: 14,
  },
});
