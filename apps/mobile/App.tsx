// import { StatusBar } from "expo-status-bar";
// import { TamaguiProvider, Theme } from "tamagui";
// import config from "./tamagui.config";
// // import { HomeScreen } from "./screens/HomeScreen";

// export default function App() {
//   return (
//     <TamaguiProvider config={config} defaultTheme="dark">
//       <Theme name="dark">
//         {/* <HomeScreen /> */}
//         <StatusBar style="light" />
//       </Theme>
//     </TamaguiProvider>
//   );
// }

import { TamaguiProvider, Theme } from "tamagui";
import config from "./tamagui.config";
import { HomeScreen } from "./screens/HomeScreen";

export default function App() {
  return (
    <TamaguiProvider config={config} defaultTheme="dark">
      <Theme name="dark">
        <HomeScreen />
      </Theme>
    </TamaguiProvider>
  );
}