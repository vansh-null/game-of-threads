'use client'
import { Component, ReactNode } from 'react'

interface Props { children: ReactNode }
interface State { hasError: boolean }

export default class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props)
    this.state = { hasError: false }
  }
  static getDerivedStateFromError() { return { hasError: true } }
  render() {
    if (this.state.hasError) return (
      <div style={{ textAlign: 'center', padding: '5rem 2rem' }}>
        <p style={{ fontFamily: 'Cinzel, serif', fontSize: 20, marginBottom: 12 }}>Something went wrong</p>
        <p style={{ color: '#888', marginBottom: 24, fontSize: 14 }}>Please refresh the page</p>
        <button onClick={() => window.location.reload()} className="btn-primary">Refresh</button>
      </div>
    )
    return this.props.children
  }
}