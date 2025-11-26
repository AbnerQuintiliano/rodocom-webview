import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { WebView } from "react-native-webview";

export default function App() {
  return (
    <SafeAreaView style={{ flex: 1 }} edges={["top", "bottom"]}>
      <WebView
        source={{ uri: "http://192.168.15.7:8081" }}
        style={{ flex: 1 }}
      />
    </SafeAreaView>
  );
}
