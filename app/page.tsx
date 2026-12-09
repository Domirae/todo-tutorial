import Link from "next/link"

import { TodoApp } from "@/components/todo-app"

export default function Page() {
  return (
    <main className="mx-auto flex min-h-svh w-full max-w-md flex-col gap-6 p-6 pt-16">
      <header className="flex flex-col gap-1">
        <span className="text-xs font-semibold tracking-wide text-muted-foreground">
          {new Date().toLocaleDateString("ko-KR", {
            month: "long",
            day: "numeric",
            weekday: "long",
          })}
        </span>
        <h1 className="flex items-center gap-2 text-5xl font-extrabold tracking-tighter">
          <span className="bg-gradient-to-br from-violet-600 via-fuchsia-500 to-orange-400 bg-clip-text text-transparent">
            오늘의 할 일
          </span>
          <span className="mt-3 size-2.5 rounded-full bg-orange-400" aria-hidden />
        </h1>
        <Link
          href="/guide"
          className="text-xs text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
        >
          사용법 보기
        </Link>
      </header>
      <TodoApp />
    </main>
  )
}
