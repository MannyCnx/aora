// Lets NativeWind's className styling reach components from other libraries.
import { cssInterop } from "nativewind";
import { SafeAreaView } from "react-native-safe-area-context";

cssInterop(SafeAreaView, { className: "style" });
