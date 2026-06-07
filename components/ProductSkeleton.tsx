export default function ProductSkeleton() {
  return (
    <div style={{ animation: 'pulse 1.5s infinite' }}>
      <div style={{ aspectRatio: '3/4', background: '#e5e5e5', borderRadius: 4, marginBottom: 12 }} />
      <div style={{ height: 16, background: '#e5e5e5', borderRadius: 4, marginBottom: 8, width: '70%' }} />
      <div style={{ height: 14, background: '#e5e5e5', borderRadius: 4, width: '40%' }} />
      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
      `}</style>
    </div>
  )
}