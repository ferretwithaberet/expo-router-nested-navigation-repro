import { Redirect } from "expo-router";
import React from "react";

const Index = () => {
  return (
    <Redirect
      href={{
        pathname: "/[tenantId]/[role]/(tabs)/tab1",
        params: { tenantId: "1", role: "user" },
      }}
    />
  );
};

export default Index;
