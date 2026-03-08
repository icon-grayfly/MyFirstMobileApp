import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>ICONOVOUS Fintech</Text>

      <View style={styles.card}>
        <Text style={styles.balanceLabel}>Available Balance</Text>
        <Text style={styles.balance}>$12,450.00</Text>
      </View>

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Send Money</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button2}>
        <Text style={styles.buttonText}>Transaction History</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f172a",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },

  title: {
    fontSize: 28,
    color: "#38bdf8",
    fontWeight: "bold",
    marginBottom: 40,
  },

  card: {
    width: "100%",
    backgroundColor: "#1e293b",
    padding: 25,
    borderRadius: 15,
    marginBottom: 40,
    alignItems: "center",
  },

  balanceLabel: {
    color: "#94a3b8",
    fontSize: 16,
  },

  balance: {
    color: "white",
    fontSize: 32,
    fontWeight: "bold",
    marginTop: 10,
  },

  button: {
    backgroundColor: "#2563eb",
    padding: 15,
    width: "100%",
    borderRadius: 10,
    marginBottom: 15,
    alignItems: "center",
  },

  button2: {
    backgroundColor: "#475569",
    padding: 15,
    width: "100%",
    borderRadius: 10,
    alignItems: "center",
  },

  buttonText: {
    color: "white",
    fontSize: 18,
  },
});
