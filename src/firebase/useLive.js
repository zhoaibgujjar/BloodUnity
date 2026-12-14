import { useEffect, useState } from 'react'
import { collection, onSnapshot, query, where } from 'firebase/firestore'
import { db } from './config'

export function useLive(name, field, value) {
  const [rows, setRows] = useState(null)
  const [error, setError] = useState('')
  useEffect(() => {
    const ref = collection(db, name)
    return onSnapshot(field ? query(ref, where(field, '==', value)) : ref,
      s => setRows(s.docs.map(d => ({ id: d.id, ...d.data() }))),
      () => setError('Could not load data.'))
  }, [name, field, value])
  return [rows ?? [], error || (!rows ? 'Loading...' : rows.length ? '' : 'Nothing here yet.')]
}