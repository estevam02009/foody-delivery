import React from 'react';
import { View, Text, Pressable } from 'react-native';


export default function SettingsScreen({ navigation }: any) {
    return (
        <View style={{ flex: 1, backgroundColor: '#fff' }}>
            <Pressable onPress={() => navigation.replace('Welcome')} style={{ padding: 16, borderBottomWidth: 1, borderColor: '#eee' }}>
                <Text>Desconectar</Text>
            </Pressable>
        </View>
    );
}