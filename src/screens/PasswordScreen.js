import React, { useState } from 'react'
import { Text, View, Button } from 'react-native'
import { StatusBar } from 'expo-status-bar';
import { StyleSheet } from 'react-native';
import { TouchableOpacity } from 'react-native';

let current_password = ""
let c = 0

const MainAppScreen = () => {
    const [displayText, setDisplayText] = 
            useState(' '); 
    const handlePress_add = (num) => {
        if (current_password == " ") {
            current_password=""
        }
        current_password+=num
        c+=1
        setDisplayText(current_password)
    };
    const handlePress_remove = (num) => {
        // current_password 
        current_password = current_password.slice(0, -1);
        if (current_password == "") {
            current_password = " "
        }
        c--;
        setDisplayText(current_password)
    };
    const handlePress_reset = (num) => {
        current_password=" "
        c=0
        setDisplayText(current_password)
    };

    return (
        <View>
            <Text style={styles.container} >This is Password screen</Text>
            <Text style={styles.text_btn} >{displayText}</Text>
            <View>
                <View style={styles.num_pad}>
                    <TouchableOpacity style={styles.button} 
                        onPress={() => handlePress_add("1")}
                    >
                        <Text style={styles.text_btn}>1</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.button} 
                        onPress={() => handlePress_add("2")}
                    >
                        <Text style={styles.text_btn}>2</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.button} 
                        onPress={() => handlePress_add("3")}
                    >
                        <Text style={styles.text_btn}>3</Text>
                    </TouchableOpacity>
                </View>
                
                <View style={styles.num_pad}>
                    <TouchableOpacity style={styles.button} 
                        onPress={() => handlePress_add("4")}
                    >
                        <Text style={styles.text_btn}>4</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.button} 
                        onPress={() => handlePress_add("5")}
                    >
                        <Text style={styles.text_btn}>5</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.button} 
                        onPress={() => handlePress_add("6")}
                    >
                        <Text style={styles.text_btn}>6</Text>
                    </TouchableOpacity>
                </View>
                
                <View style={styles.num_pad}>
                    <TouchableOpacity style={styles.button} 
                        onPress={() => handlePress_add("7")}
                    >
                        <Text style={styles.text_btn}>7</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.button} 
                        onPress={() => handlePress_add("8")}
                    >
                        <Text style={styles.text_btn}>8</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.button} 
                        onPress={() => handlePress_add("9")}
                    >
                        <Text style={styles.text_btn}>9</Text>
                    </TouchableOpacity>
                </View>
                
                <View style={styles.num_pad}>
                    <TouchableOpacity style={styles.button} 
                        onPress={() => handlePress_reset("")}
                    >
                        <Text style={styles.text_btn}>reset</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.button} 
                        onPress={() => handlePress_add("0")}
                    >
                        <Text style={styles.text_btn}>0</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.button} 
                        onPress={() => handlePress_remove("")}
                    >
                        <Text style={styles.text_btn}>{"<="}</Text>
                    </TouchableOpacity>
                </View>

            </View>
        </View>
    )
}
const styles = StyleSheet.create({
    container: {
        fontSize: 20,
        textAlign:"center"
    },

    num_pad: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        marginBottom: 10,
    },
    
    button: {
        width: 80,
        height: 80,
        backgroundColor: '#2196F3',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 10,
    },
    text_btn: {
        fontSize: 30,
        fontWeight:"bold"
    },
});


export default MainAppScreen