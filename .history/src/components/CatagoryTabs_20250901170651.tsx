import React from 'react';
import { View, Text, Pressable, StyleSheet, ScrollView } from 'react-native';
import { colors } from '../theme/colors';


export default function CategoryTabs({ categories, active, onChange }: { categories: string[]; active: string; onChange: (c: string) => void }) {
    return (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
            {categories.map(c => (
                <Pressable key={c} onPress={() => onChange(c)} style={[styles.tab, active === c && styles.active]}>
                    <Text style={[styles.label, active === c && styles.activeLabel]}>{c}</Text>
                </Pressable>
            ))}
        </ScrollView>
    );
}


const styles = StyleSheet.create({
    row: { paddingHorizontal: 12, gap: 8 },
    tab: { paddingVertical: 8, paddingHorizontal: 12, borderRadius: 14, borderWidth: 1, borderColor: colors.border, backgroundColor: '#fff' },
    active: { backgroundColor: colors.primary },
    label: { color: '#111' },
    activeLabel: { color: '#fff', fontWeight: '700' },
});