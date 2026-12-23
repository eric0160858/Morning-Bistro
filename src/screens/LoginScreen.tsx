
import { MemberState, ScreenId } from '../types';

interface LoginScreenProps {
  member: MemberState;
  onLoginSuccess: (account: string, provider?: string) => void;
  onLogout: () => void;
  onNavigate: (screen: ScreenId) => void;
}

export function LoginScreen({
  member,
  onLoginSuccess,
  onLogout,
  onNavigate,
}: LoginScreenProps) {
  return <main className="max-w-md mx-auto w-full py-12 px-6">
    <button onClick={()=>onNavigate('home')} className="text-light-primary cursor-pointer">← 回到首頁</button>
    <section className="bg-white rounded-3xl p-7 mt-8 shadow-sm">
      <p className="font-semibold text-light-primary">晨光食肆 · 體驗會員</p>
      <h1 className="text-3xl font-bold my-4">{member.isLoggedIn ? '歡迎回來' : '免帳密體驗會員'}</h1>
      <p className="leading-7">{member.isLoggedIn ? '目前有 '+member.points+' 點體驗點數。' : '點一下即可體驗集點，不需要提供手機號碼或密碼。'}重新整理後，點數與訂單會重設。</p>
      <button className="mt-8 py-4 w-full rounded-full bg-light-primary text-white font-bold cursor-pointer" onClick={()=>{if(member.isLoggedIn) onLogout(); else onLoginSuccess('體驗會員');onNavigate('home')}}>{member.isLoggedIn?'登出體驗會員':'開始體驗'}</button>
    </section>
  </main>
}
