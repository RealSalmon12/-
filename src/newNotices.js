import { useEffect, useState } from 'react'
import { supabase } from './supabase.js'

// 사흘 안에 올라온 가정통신문 수 (전체 탭 빨간 점, 전체 화면 숫자)
export function useNewNotices(classId) {
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!classId) return
    const since = new Date(Date.now() - 3 * 86400_000).toISOString()
    supabase.from('notices').select('id', { count: 'exact', head: true })
      .eq('class_id', classId).gte('created_at', since)
      .then(({ count }) => setN(count ?? 0))
  }, [classId])
  return n
}
