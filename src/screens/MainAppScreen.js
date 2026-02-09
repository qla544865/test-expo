import * as React from 'react'
import { Text, View, Button } from 'react-native'
import { StatusBar } from 'expo-status-bar';
import { StyleSheet } from 'react-native';
import { TouchableOpacity } from 'react-native';

let test = ""

const handlePress = (num) => {
    alert(`CLICKED ${num}`);
};

const MainAppScreen = () => {
  return (
    <View>
        <Text style={styles.container} >This is Main screen</Text>
        <Text style={styles.container} >{test}</Text>
            {/* <Button
                title="Nhấn vào tôi"
                onPress={() => handlePress(1)}
                color="#2196F3"
            /> */}

            
            <TouchableOpacity style={styles.button} onPress={() => alert('Đã nhấn!')}>
                <Text style={styles.text}>Nhấn tôi 123</Text>
            </TouchableOpacity>

            {/* <TouchableOpacity style={styles.btn} onPress={() => handlePress(1)}>
                <Text style={styles.text_btn}>My button</Text>
            </TouchableOpacity> */}
    </View>
  )
}
const styles = StyleSheet.create({
    container: {
        fontSize: 20,
        textAlign:"center"
    },
    
    button: {
        width: 200,
        height: 60,
        backgroundColor: '#2196F3',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 10,
    },
    text_btn: {
        fontSize: 18
    },
});


export default MainAppScreen