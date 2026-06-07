import { supabase } from '@/lib/supabase'
import ProductDetail from './ProductDetail'

export async function generateMetadata({ params }: any) {
  const { id } = await params
  const { data } = await supabase.from('products').select('name,description,images').eq('id', id).single()
  return {
    title: data ? `${data.name} — Game of Threads` : 'Product — Game of Threads',
    description: data?.description || 'Handcrafted clothing made to order.',
    openGraph: {
      images: data?.images?.[0] ? [data.images[0]] : [],
    }
  }
}

export default async function ProductPage({ params }: any) {
  const { id } = await params
  const { data: product } = await supabase
    .from('products').select('*').eq('id', id).single()
  if (!product) return (
    <div style={{ textAlign: 'center', padding: '5rem', fontFamily: 'Cinzel, serif' }}>Product not found.</div>
  )
  return <ProductDetail product={product} />
}