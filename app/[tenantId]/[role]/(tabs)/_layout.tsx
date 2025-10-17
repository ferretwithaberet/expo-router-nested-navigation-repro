import { Tabs, useLocalSearchParams } from "expo-router";
import { Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const TabsLayout = () => {
  const params = useLocalSearchParams<{ tenantId: string; role: string }>();

  return (
    <SafeAreaView style={{ flex: 1 }} edges={["top"]}>
      <Text>Tab params: {JSON.stringify(params, null, 2)}</Text>

      <Tabs screenOptions={{ headerShown: false }}>
        <Tabs.Screen
          name="tab1"
          options={{ href: { pathname: "/[tenantId]/[role]/tab1", params } }}
        />

        <Tabs.Screen
          name="tab2"
          options={{ href: { pathname: "/[tenantId]/[role]/tab2", params } }}
        />
      </Tabs>
    </SafeAreaView>
  );
};

export default TabsLayout;
