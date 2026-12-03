import { useEffect, useMemo, useState } from 'react';
import { FlatList, Share, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { Stack, useLocalSearchParams } from 'expo-router';
import { BadgeCheck, Share2 } from 'lucide-react-native';
import { api, media, SITE_URL } from '@/lib/api';
import { C } from '@/lib/theme';
import { useProducts } from '@/lib/useProducts';
import { ProductCard } from '@/components/ProductCard';
import { Avatar, Button, Empty, ErrorBox, Loading } from '@/components/ui';
import TrustBadge from '@/components/TrustBadge';

type Shop = { id: string; name: string; avatarUrl: string | null; verified: boolean; joinedAt: string; activeListings: number };

/** Cửa hàng người bán: thông tin + các tin đang bán (cùng dữ liệu với trang /cua-hang trên web). */
export default function ShopScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [shop, setShop] = useState<Shop | null>(null);
  const [error, setError] = useState('');
  const load = () => { setError(''); api<Shop>(`/search/shops/${id}`).then(setShop).catch(e => setError(e.message)); };
  useEffect(load, [id]);
  if (error) return <ErrorBox message={error} onRetry={load} />;
  if (!shop) return <Loading />;
  return <ShopList shop={shop} />;
}

function ShopList({ shop }: { shop: Shop }) {
  const { width } = useWindowDimensions();
  const params = useMemo(() => ({ sellerId: shop.id, sort: 'new' }), [shop.id]);
  const list = useProducts(params);
  const col = (width - 36) / 2;
  const joined = new Date(shop.joinedAt).toLocaleDateString('vi-VN', { month: '2-digit', year: 'numeric' });
  const shareUrl = `${SITE_URL}/cua-hang/${shop.id}`;

  return (
    <View style={{ flex: 1, backgroundColor: C.paper }}>
      <Stack.Screen options={{ title: shop.name }} />
      <FlatList data={list.items} keyExtractor={i => i.id} numColumns={2}
        columnWrapperStyle={{ gap: 12, paddingHorizontal: 12 }} contentContainerStyle={{ gap: 12, paddingBottom: 24 }}
        ListHeaderComponent={<View style={st.head}>
          <Avatar name={shop.name} url={shop.avatarUrl ? media(shop.avatarUrl) : null} size={64} />
          <Text style={st.name}>{shop.name}</Text>
          {shop.verified ? <View style={st.verified}><BadgeCheck size={16} color={C.brand} /><Text style={{ color: C.brandDark, fontWeight: '700' }}>Đã xác thực</Text></View> : null}
          <TrustBadge userId={shop.id} />
          <Text style={st.meta}>{shop.activeListings.toLocaleString('vi-VN')} tin đang bán · Tham gia {joined}</Text>
          <Button title="Chia sẻ cửa hàng" variant="outline" icon={<Share2 size={18} color={C.brand} />} onPress={() => Share.share({ message: `${shop.name} trên Tất Tần Tật — ${shareUrl}` })} />
        </View>}
        renderItem={({ item }) => <ProductCard p={item} width={col} />}
        onEndReached={list.more} onEndReachedThreshold={0.6} refreshing={list.refreshing} onRefresh={list.refresh}
        ListEmptyComponent={list.loading ? <Loading /> : <Empty title="Chưa có tin đang bán" text="Người bán này hiện chưa có tin nào đang hiển thị." />} />
    </View>
  );
}

const st = StyleSheet.create({
  head: { alignItems: 'center', gap: 8, padding: 16, backgroundColor: C.white, marginBottom: 4 },
  name: { fontSize: 20, fontWeight: '800', color: C.ink },
  verified: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  meta: { color: C.muted, fontSize: 13 },
});
