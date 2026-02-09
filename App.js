import React, { useEffect, useState } from 'react';
import { View, Text, FlatList } from 'react-native';
import GetAppList from 'react-native-get-app-list';

export default function App() {
  const [apps, setApps] = useState([]);

  useEffect(() => {
    GetAppList.getAll().then((list) => {
      setApps(list);
    });
  }, []);

  return (
    <FlatList
      data={apps}
      keyExtractor={(item) => item.packageName}
      renderItem={({ item }) => (
        <Text>{item.appName} - {item.packageName}</Text>
      )}
    />
  );
}






// import { StatusBar } from 'expo-status-bar';
// import { StyleSheet, Text, View } from 'react-native';
// // import {SafeAreaView, SafeAreaProvider} from 'react-native-safe-area-context';
// import { getInstalledApps } from 'react-native-get-app-list';

// import NoneScreen from './src/screens/NoneScreens';
// import PasswordScreen from './src/screens/PasswordScreen';
// import MainAppScreen from './src/screens/MainAppScreen';

// export default function App() {
//     return (
//         <View style={styles.container}>
//             {/* <PasswordScreen></PasswordScreen> */}
//             <MainAppScreen></MainAppScreen>
//             <StatusBar style="auto" />
//         </View>
//     );
// }

// const styles = StyleSheet.create({
//     container: {
//         // flex: 1,
//         backgroundColor: '#ffffffff',
//         // alignItems: 'center',
//         // justifyContent: 'center',
//         // width: 1000
//         textAlign:"center",
//         padding: 30
//     },
// });
