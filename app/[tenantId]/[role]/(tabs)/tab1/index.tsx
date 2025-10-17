import { Button } from "@react-navigation/elements";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Text, View } from "react-native";

const Index = () => {
  const router = useRouter();
  const params = useLocalSearchParams<{ tenantId: string; role: string }>();

  return (
    <View>
      <Text>Index 1</Text>

      <Button
        onPress={() =>
          router.replace({
            pathname: "/[tenantId]/[role]/tab1",
            params: {
              ...params,
              role: "admin",
            },
          })
        }
      >
        Replace to /1/admin/tab1
      </Button>

      <Text>Tab1 params: {JSON.stringify(params, null, 2)}</Text>
    </View>
  );
};

export default Index;
