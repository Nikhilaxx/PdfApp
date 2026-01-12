import React, { useEffect, useState } from "react";
import { SafeAreaView, Button, Alert } from "react-native";
import NutrientView from "@nutrient-sdk/react-native";
import { NativeModules } from "react-native";

const Nutrient = NativeModules.Nutrient;
const ORIGINAL_PDF = "sample.pdf";

export default function App() {
  const [savedPath, setSavedPath] = useState<string | null>(null);

  useEffect(() => {
    // Set your Nutrient license key ONCE
    Nutrient.setLicenseKey("f5uj2tiBZF14flTIi6nNXxgpFzWgM1QTBfIYXZsH-PjThfktcnwrIfvvt4M2jc0jQ0IALLd4p4WGF_LCo3CKrIm3i6E9nxlyYeSIUbQJSjAQKrR22uOdU2CDcCVhYyaS0258AlzRFb4p1N06XvGr01mN5lwoIKtZ5penJJKhklCpVlG_o9YEgVWfRw7Et-2vpHq4a1AfjZHAGfFyhtFdjtoeADNJBHEzTK94U8M61e9IWZ3HMQ8eeinfmxDOcMIFX-lze5ZIFkhifkGj209OytXvV4JDb_LNwvG0IWGqsxKKNSj13LJZ9NDRJNGOESVhLlyXjDrraTVxled1yf8pulCRPiGPWAm-JCQ0TcOocfjNNFnKBtVU9wGTcIGYSW25WWN1la8cJpLBnACPvljo8N9JJFSbMpLphBeq4OQbUtB7fSF_8Qxl1_DjLKwdaTTaiyaRbx6MMUqScFAL3GVJ1kr2_okc5V6oKahrRmdQ4eGJBP2xD7VeJgrFIlPLeKspgEvrRf7NWR254Ok34BIngdaZZTEFZWrYsSl8N1s0WonF3_F_M32W9b9q5Hw6qz7jC0KMgOylntL7FhrvdUySwv8tDM3clFZ8TeC2_BWi1OiFy7DHqqxEXrCZJYlDqPWc9hn4hQqvxwqQQgnvmM_btA==");
  }, []);

  return (
    <SafeAreaView style={{ flex: 1 }}>
      {!savedPath ? (
        <NutrientView
          document={ORIGINAL_PDF}
          style={{ flex: 1 }}
          onDocumentSaved={(event: any) => {
            const path = event?.path;

            if (path) {
              const fileUrl = `file://${path}`;
              setSavedPath(fileUrl);

              Alert.alert(
                "Saved",
                "Annotated PDF saved locally!"
              );
            }
          }}
        />
      ) : (
        <>
          <Button
            title="Open Annotated PDF"
            onPress={() => {}}
          />
          <Button
            title="Back to Editing Original"
            onPress={() => setSavedPath(null)}
          />
          <NutrientView
            document={savedPath}
            style={{ flex: 1 }}
          />
        </>
      )}
    </SafeAreaView>
  );
}
