import React, { useMemo, useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet } from 'react-native';
import { MENU } from '../data/mock';
import { colors } from '../theme/colors';


export default function AdminEditItemScreen({ route, navigation }: any) {
    const item = useMemo(() => MENU.find(x => x.id === route.params.id), [route.params.id]);
    const [name, setName] = useState(item?.name || '');
    const [desc, setDesc] = useState(item?.description || '');
    const [price, setPrice] = useState(String(item?.price || 0));
    const [cat, setCat] = useState(item?.category || '');


    const save = () => {
        // Only UI mock – would call API here
        navigation.goBack();
    };


    return (
        <View style={styles.wrap}>
            <Text style={styles.header}>Editar Produto</Text>
            <Text style={styles.label}>Descrição</Text>
            <TextInput value={name} onChangeText={setName} style={styles.input} />
            <TextInput value={desc} onChangeText={setDesc} style={[styles.input, { height: 80 }]} multiline />
            <Text style={styles.label}>Preço</Text>
            <TextInput value={price} onChangeText={setPrice} style={styles.input} keyboardType='number-pad' />
            <Text style={styles.label}>Categoria</Text>
            <TextInput value={cat} onChangeText={setCat} style={styles.input} />
            <Pressable onPress={save} style={styles.btn}><Text style={styles.btnTxt}>Salvar</Text></Pressable>
        </View>
    );
}


const styles = StyleSheet.create({
    wrap: { flex: 1, backgroundColor: '#fff', padding: 16 },
    header: { fontWeight: '700', marginBottom: 8 },
    label: { color: '#666', marginTop: 8 },
    input: { borderWidth: 1, borderColor: '#eee', borderRadius: 10, padding: 12, marginTop: 4 },
    btn: { backgroundColor: colors.primary, padding: 12, borderRadius: 10, alignItems: 'center', marginTop: 16 },
    btnTxt: { color: '#fff', fontWeight: '700' },
});