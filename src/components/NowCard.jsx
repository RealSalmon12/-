import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

// 학교마다 종 시간이 달라서 정확하지 않음: 흔한 고등학교 시간표(50분 수업, 10분 쉬고, 4교시 뒤 점심)로 어림
const START = { 1: '08:40', 2: '09:40', 3: '10:40', 4: '11:40', 5: '13:30', 6: '14:30', 7: '15:30', 8: '16:30' }
const LENGTH = 50
const toMin = (hhmm) => { const [h, m] = hhmm.split(':').map(Number); return h * 60 + m }

function useSeoulMinutes() {
  const read = () => {
    const [h, m] = new Date().toLocaleTimeString('en-GB', { timeZone: 'Asia/Seoul', hour: '2-digit', minute: '2-digit' }).split(':').map(Number)
    return (h % 24) * 60 + m
  }
  const [now, setNow] = useState(read)
  useEffect(() => {
    const id = setInterval(() => setNow(read()), 30_000)
    return () => clearInterval(id)
  }, [])
  return now
}

// 홈 맨 위: 오늘 수업 한 줄 + 지금/다음 수업
export default function NowCard({ timetable, empty }) {
  const now = useSeoulMinutes()
  const rows = [...timetable.data].sort((a, b) => a.period - b.period)

  if (!rows.length) {
    return (
      <Link to="/timetable" className="now-card">
        <p className="now-empty">{timetable.loading ? '시간표 불러오는 중…' : timetable.error || empty || '오늘은 수업이 없어요. 이번 주 시간표 보기'}</p>
      </Link>
    )
  }

  const state = (r) => {
    const s = START[r.period] && toMin(START[r.period])
    if (s == null) return ''
    if (now >= s + LENGTH) return 'done'
    if (now >= s) return 'now'
    return ''
  }
  const cur = rows.find((r) => state(r) === 'now')
  const next = rows.find((r) => START[r.period] && toMin(START[r.period]) > now)
  const allDone = rows.every((r) => state(r) === 'done')
  const teacher = (r) => r.teacher ? ` · ${r.teacher}` : ''

  return (
    <Link to="/timetable" className="now-card" aria-label="오늘 시간표, 눌러서 이번 주 보기">
      <div className="now-periods">
        {rows.map((r) => (
          <span key={r.period} className={`${state(r)} ${r.changed ? 'changed' : ''}`}>
            <b>{r.period}</b>{r.subject}
          </span>
        ))}
      </div>
      {cur && (
        <p className="now-line"><span className="k">지금</span>
          <span><b>{cur.subject}</b>{cur.changed && <span className="changed-tag">변경</span>}<small>{cur.period}교시{teacher(cur)}</small></span>
        </p>
      )}
      {next && (
        <p className={cur ? 'next-line' : 'now-line'}><span className="k">다음</span>
          <span>{cur ? next.subject : <b>{next.subject}</b>}{next.changed && <span className="changed-tag">변경</span>}<small>{next.period}교시{teacher(next)}</small></span>
        </p>
      )}
      {allDone && <p className="now-empty">오늘 수업이 다 끝났어요.</p>}
    </Link>
  )
}
