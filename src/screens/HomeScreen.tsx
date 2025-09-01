import React, { useMemo, useState } from 'react';
import { View, FlatList } from 'react-native';
import Header from '../components/Header';
import CategoryTabs from '../components/CategoryTabs';
import MenuItemCard from '../components/MenuItemCard';
import CartBar from '../components/CartBar';
import { CATEGORIES, MENU } from '../data/mock';


export default function HomeScreen() {
    const [cat, setCat] = useState(CATEGORIES[0]);
    const data = useMemo(() => MENU.filter(m => m.category === cat), [cat]);


    return (
        <View style={{ flex: 1, backgroundColor: '#fff' }}>
            <Header />
            <CategoryTabs categories={CATEGORIES} active={cat} onChange={setCat} />
            <FlatList data={data} keyExtractor={i => i.id} renderItem={({ item }) => <MenuItemCard item={item} />} />
            <CartBar />
        </View>
    );
}