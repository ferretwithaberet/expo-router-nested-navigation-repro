import { useLocalSearchParams } from "expo-router";
import { Text, View } from "react-native";

const Index = () => {
  const params = useLocalSearchParams<{ tenantId: string; role: string }>();

  return (
    <View style={{ flex: 1 }}>
      <Text>Index 1</Text>
      <Text>Tab2 params: {JSON.stringify(params, null, 2)}</Text>
    </View>
  );
};

export default Index;
