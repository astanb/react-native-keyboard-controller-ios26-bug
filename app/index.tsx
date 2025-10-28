import React from "react";
import { StyleSheet, TextInput, View } from "react-native";
import {
  KeyboardAwareScrollView,
  KeyboardProvider,
  KeyboardToolbar,
} from "react-native-keyboard-controller";

import { GestureHandlerRootView } from "react-native-gesture-handler";
import {
  SafeAreaProvider,
  initialWindowMetrics,
} from "react-native-safe-area-context";

export default function ToolbarExample() {
  return (
    <SafeAreaProvider initialMetrics={initialWindowMetrics}>
      <GestureHandlerRootView style={styles.root}>
        <KeyboardProvider statusBarTranslucent>
          <KeyboardAwareScrollView
            bottomOffset={100}
            style={scrollViewStyles}
            contentContainerStyle={styles.containerContent}
          >
            <TextInput
              placeholder="Your name"
              placeholderTextColor="red"
              style={styles.textInput}
            />
            <TextInput
              placeholder="Your surname"
              placeholderTextColor="red"
              style={styles.textInput}
            />
            <TextInput
              placeholder="Tell us funny facts about you"
              placeholderTextColor="red"
              style={styles.textInput}
            />
            <View style={styles.row}>
              <View style={styles.birthday}>
                <TextInput
                  placeholder="DD"
                  placeholderTextColor="red"
                  style={styles.textInput}
                />
              </View>
              <View style={[styles.birthday, styles.withPadding]}>
                <TextInput
                  placeholder="MM"
                  placeholderTextColor="red"
                  style={styles.textInput}
                />
              </View>
              <View style={styles.birthday}>
                <TextInput
                  placeholder="YYYY"
                  placeholderTextColor="red"
                  style={styles.textInput}
                />
              </View>
            </View>
            <TextInput
              placeholder="Country"
              placeholderTextColor="red"
              style={styles.textInput}
            />
            <TextInput
              placeholder="Region of the city"
              placeholderTextColor="red"
              style={styles.textInput}
            />
            <TextInput
              placeholder="City where you currently live"
              placeholderTextColor="red"
              style={styles.textInput}
            />
            <TextInput
              placeholder="Street name"
              placeholderTextColor="red"
              style={styles.textInput}
            />
            <TextInput
              placeholder="House number"
              placeholderTextColor="red"
              style={styles.textInput}
            />
            <TextInput
              placeholder="Flat number"
              placeholderTextColor="red"
              style={styles.textInput}
            />
            <TextInput
              placeholder="Input 1"
              placeholderTextColor="red"
              style={styles.textInput}
            />
            <TextInput
              placeholder="Input 2"
              placeholderTextColor="red"
              style={styles.textInput}
            />
            <TextInput
              placeholder="Input 3"
              placeholderTextColor="red"
              style={styles.textInput}
            />
            <TextInput
              placeholder="Input 4"
              placeholderTextColor="red"
              style={styles.textInput}
            />
            <TextInput
              placeholder="Input 5"
              placeholderTextColor="red"
              style={styles.textInput}
            />
            <TextInput
              placeholder="Input 6"
              placeholderTextColor="red"
              style={styles.textInput}
            />
            <TextInput
              placeholder="Input 7"
              placeholderTextColor="red"
              style={styles.textInput}
            />
            <TextInput
              placeholder="Input 8"
              placeholderTextColor="red"
              style={styles.textInput}
            />
            <TextInput
              placeholder="Input 9"
              placeholderTextColor="red"
              style={styles.textInput}
            />
            <TextInput
              placeholder="Input 10"
              placeholderTextColor="red"
              style={styles.textInput}
            />
            <TextInput
              placeholder="Input 11"
              placeholderTextColor="red"
              style={styles.textInput}
            />
            <TextInput
              placeholder="Input 12"
              placeholderTextColor="red"
              style={styles.textInput}
            />
          </KeyboardAwareScrollView>
          <KeyboardToolbar />
        </KeyboardProvider>
      </GestureHandlerRootView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  container: {
    flex: 1,
    backgroundColor: "white",
  },
  containerContent: {
    paddingVertical: 24,
  },
  row: {
    flexDirection: "row",
  },
  birthday: {
    flex: 1 / 3,
  },
  withPadding: {
    paddingHorizontal: 16,
  },
  textInput: {
    borderBottomWidth: 1,
    borderBottomColor: "lightgrey",
    paddingVertical: 12,
    marginBottom: 24,
    marginHorizontal: 16,
    color: "black",
  },
});
const scrollViewStyles = [styles.withPadding, styles.container];
