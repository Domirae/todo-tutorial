import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "사용법 | 오늘의 할 일",
}

const STEPS: { title: string; body: string }[] = [
  {
    title: "할 일 추가",
    body: "입력창에 할 일을 쓰고 Enter를 누르면 목록에 추가됩니다.",
  },
  {
    title: "완료 표시",
    body: "할 일 왼쪽의 체크박스를 누르면 완료로 표시되고, 다시 누르면 되돌아갑니다.",
  },
  {
    title: "내용 수정",
    body: "할 일 글자를 더블클릭하면 고칠 수 있습니다. Enter로 저장하고 Esc로 취소합니다. 비워 두면 원래 내용이 유지됩니다.",
  },
  {
    title: "삭제",
    body: "할 일 오른쪽의 휴지통 버튼을 누르면 지워집니다.",
  },
  {
    title: "필터",
    body: "전체 · 진행중 · 완료 탭으로 보고 싶은 할 일만 골라 볼 수 있습니다.",
  },
  {
    title: "완료한 일 지우기",
    body: "완료한 일이 있으면 목록 아래 버튼으로 한 번에 지울 수 있습니다.",
  },
  {
    title: "저장",
    body: "할 일은 이 브라우저에 저장됩니다. 다른 브라우저나 기기에서는 보이지 않습니다.",
  },
]

export default function GuidePage() {
  return (
    <main className="mx-auto flex min-h-svh w-full max-w-md flex-col gap-6 p-6 pt-16">
      <header className="flex flex-col gap-1">
        <Link
          href="/"
          className="text-xs font-semibold tracking-wide text-muted-foreground hover:text-foreground"
        >
          ← 할 일로 돌아가기
        </Link>
        <h1 className="text-5xl font-extrabold tracking-tighter">
          <span className="bg-gradient-to-br from-violet-600 via-fuchsia-500 to-orange-400 bg-clip-text text-transparent">
            사용법
          </span>
        </h1>
      </header>
      <ol className="flex flex-col gap-4">
        {STEPS.map((step, i) => (
          <li key={step.title} className="flex gap-3">
            <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-semibold">
              {i + 1}
            </span>
            <div className="flex flex-col gap-1">
              <h2 className="text-sm font-semibold">{step.title}</h2>
              <p className="text-sm text-muted-foreground">{step.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </main>
  )
}
