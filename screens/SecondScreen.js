import React from "react";
import { View, Text , Button, StyleSheet } from "react-native-web";

const FirstScreen = (props) => {
    console.log(props);

    return (
        <View style={StyleSheet.container}>
            <Text style={StyleSheet.text}>First Screen</Text>
            <Button title="Go Back" onPress={() => {props.navigation.goBack("First")}} />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "ceneter",
        backgroundColor: "lightblue",
    },
    text: {
        fontSize: 30,
        fontWeight: "bold",
        color: "#333",
        paddinng: 10,
        textAlign: "center",
    }
});

export default SecondScreen;