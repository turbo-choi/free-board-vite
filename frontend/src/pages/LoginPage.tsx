import { type FormEvent, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { toast } from 'sonner'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { toApiError } from '@/lib/api'
import { useAuth } from '@/hooks/useAuth'

export function LoginPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const { login } = useAuth()

  const [email, setEmail] = useState('admin@corp.com')
  const [password, setPassword] = useState('admin1234')
  const [loading, setLoading] = useState(false)

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!email.trim() || !password.trim()) {
      toast.error('이메일과 비밀번호를 입력하세요.')
      return
    }

    try {
      setLoading(true)
      await login({ email: email.trim(), password: password.trim() })
      toast.success('로그인되었습니다.')
      const next = (location.state as { from?: string } | null)?.from ?? '/dashboard'
      navigate(next, { replace: true })
    } catch (error) {
      const apiError = toApiError(error)
      toast.error(apiError.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="grid min-h-full items-center gap-6 p-4 lg:grid-cols-[1fr_440px] lg:p-8">
      <section className="brand-band hidden min-h-[520px] flex-col justify-end p-8 lg:flex">
        <p className="text-xs font-extrabold uppercase tracking-[0.1em] text-[hsl(var(--gold))]">Internal Bulletin</p>
        <h1 className="mt-3 max-w-xl text-4xl font-extrabold leading-tight text-white">FITsmp 업무 소식을 따뜻하게 정리합니다.</h1>
        <p className="mt-4 max-w-lg text-sm leading-6 text-white/75">
          게시판, 권한, 통계, 감사 로그를 하나의 운영 화면에서 안정적으로 확인하세요.
        </p>
      </section>

      <Card className="w-full max-w-md animate-fadeSlideUp justify-self-center">
        <CardHeader>
          <p className="section-kicker">Welcome</p>
          <CardTitle className="text-2xl text-[hsl(var(--starbucks-green))]">CorpBoard Login</CardTitle>
          <CardDescription>가입된 계정으로 로그인하세요. 초기 관리자: admin@corp.com / admin1234</CardDescription>
        </CardHeader>
        <CardContent>
          <form className="space-y-4" onSubmit={onSubmit}>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@corp.local"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="비밀번호 입력"
              />
            </div>
            <Button className="w-full" disabled={loading}>
              {loading ? '로그인 중...' : '로그인'}
            </Button>
          </form>
          <p className="mt-4 text-center text-sm text-muted-foreground">
            계정이 없나요?{' '}
            <Link to="/signup" className="text-primary hover:underline">
              회원가입
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
