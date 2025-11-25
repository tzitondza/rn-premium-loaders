import React from "react";
import { ScrollView, View } from "react-native";
import * as Loaders from "rn-premium-loaders";

export default function LoaderGallery() {
  return (
    <ScrollView contentContainerStyle={{ padding: 20, gap: 40 }}>
      {Object.keys(Loaders).map((key) => {
        const Component = Loaders[key];
        return (
          <View key={key} style={{ alignItems: "center" }}>
            <Component size={80} />
          </View>
        );
      })}
    </ScrollView>
  );
}
