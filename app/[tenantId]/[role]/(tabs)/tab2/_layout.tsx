import { getHeaderTitle, Header } from "@react-navigation/elements";
import { Stack } from "expo-router";

const TabStack = () => {
  return (
    <Stack
      screenOptions={{
        header: ({ options, route, back }) => (
          <Header
            {...options}
            back={back}
            title={getHeaderTitle(options, route.name)}
            headerStatusBarHeight={0}
          />
        ),
      }}
    />
  );
};

export default TabStack;
