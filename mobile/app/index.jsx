import { Text, View, StyleSheet } from "react-native";

export default function Index() {
  return (
    <View style={styles.container}>
      <Text style={{ color: 'white' }}>
        Tech Bunny App is Ready!
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
     // Add this to fill the screen
    backgroundColor: "purple",
    
  }
});
