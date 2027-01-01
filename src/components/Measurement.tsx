import { useEffect } from 'react'

export function Measurement({ manage = false }: { manage?: boolean }) {
  useEffect(() => { window.dispatchEvent(new Event('plaza:preferencias')) }, [])
  return <div data-medicion={manage ? 'ajustes' : 'opcional'} />
}
