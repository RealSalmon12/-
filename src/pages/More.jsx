import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../supabase.js'
import { useSession, ROLE_NAMES } from '../session.jsx'
import { useToday } from '../util.js'
import Avatar from '../components/Avatar.jsx'
import { useChatUrls, useMyAvatarPath } from '../chatMedia.js'
import { useOpenReports } from './Reports.jsx'
import { useNewNotices } from '../newNotices.js'
import { PaperIcon, MegaphoneIcon, CalendarIcon, BellIcon, ChevronIcon, GearIcon, FlagIcon, UsersIcon } from '../components/Icons.jsx'

function Row({ to, icon, tone = '', label, note, badge }) {
  return (
    <li>
      <Link to={to}>
        <span className={`menu-icon ${tone}`}>{icon}</span>
        <span className="grow">{label}</span>
        {badge > 0 && <span className="badge">{badge}</span>}
        {note && <small>{note}</small>}
        <span className="chev"><ChevronIcon /></span>
      </Link>
    </li>
  )
}

// 전체 탭: 홈에서 뺀 통신문·공지·일정·호출과 반 관리, 내 계정
export default function More() {
  const { user, member, isTeacher, canPost } = useSession()
  const [avatarPath] = useMyAvatarPath(user.id, member.class_id)
  const avatarUrl = useChatUrls([avatarPath])
  const t = useToday()
  const newNotices = useNewNotices(member.class_id)
  const openReports = useOpenReports(member.class_id, isTeacher)
  const [calls, setCalls] = useState(0)

  useEffect(() => {
    if (!canPost) return
    supabase.from('admin_calls').select('id', { count: 'exact', head: true })
      .eq('class_id', member.class_id).gte('created_at', `${t}T00:00:00+09:00`)
      .then(({ count, error }) => setCalls(error ? 0 : count ?? 0))
  }, [member.class_id, t, canPost])

  return (
    <div className="page">
      <h1>전체</h1>
      <Link to="/account" className="me-card">
        <Avatar url={avatarUrl(avatarPath)} name={member.display_name} size={52} />
        <div>
          <b>{member.display_name}</b>
          <span>{member.classes.name} · {ROLE_NAMES[member.role]}</span>
        </div>
        <span className="chev"><ChevronIcon /></span>
      </Link>

      <p className="menu-group">우리 반</p>
      <ul className="menu-list">
        <Row to="/notices" icon={<PaperIcon />} label="가정통신문" badge={newNotices} />
        <Row to="/announcements" icon={<MegaphoneIcon />} tone="sun" label="선생님 공지" />
        <Row to="/dday" icon={<CalendarIcon />} label="학사일정 · D-day" />
        <Row to="/calls" icon={<BellIcon />} tone="red" label="관리자 호출" note={canPost && calls > 0 ? `오늘 ${calls}건` : null} />
      </ul>

      {isTeacher && (
        <>
          <p className="menu-group">관리</p>
          <ul className="menu-list">
            <Row to="/class" icon={<UsersIcon />} label="반 관리" note="초대 코드, 멤버" />
            <Row to="/reports" icon={<FlagIcon />} tone="red" label="채팅 신고함" badge={openReports} />
          </ul>
        </>
      )}

      <p className="menu-group">설정</p>
      <ul className="menu-list">
        <Row to="/account" icon={<GearIcon />} tone="gray" label="내 계정 · 알림 · 화면" />
      </ul>
    </div>
  )
}
