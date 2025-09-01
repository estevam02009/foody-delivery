import React, { useState } from 'react';
import { View, Text, FlatList, Pressable } from 'react-native';
import { MENU } from '../data/mock';


export default function AdminHomeScreen({ navigation }: any) {
    const [data] = useState(MENU);
    return (
        <View style={{ flex: 1, backgroundColor: '#fff' }}>
            <FlatList
                data={data}
                keyExtractor={i => i.id}
                renderItem={({ item }) => (
                    <Pressable onPress={() => navigation.navigate('AdminEditItem', { id: item.id })} style={{ padding: 16, borderBottomWidth: 1, borderColor: '#eee' }}>
                        <Text style={{ fontWeight: '700' }}>{item.name}</Text>
                        <Text>{item.category}</Text>
                    </Pressable>
                )}
            />
        </View>
    );
}