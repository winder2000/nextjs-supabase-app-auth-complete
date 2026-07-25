import { TutorialStep } from "./tutorial-step";
import { CodeBlock } from "./code-block";

const create = `create table notes (
  id bigserial primary key,
  title text
);

insert into notes(title)
values
  ('Today I created a Supabase project.'),
  ('I added some data and queried it from Next.js.'),
  ('It was awesome!');
`.trim();

const rls = `alter table notes enable row level security;
create policy "Allow public read access" on notes
for select
using (true);`.trim();

const server = `import { createClient } from '@/lib/supabase/server'

export default async function Page() {
  const supabase = await createClient()
  const { data: notes } = await supabase.from('notes').select()

  return <pre>{JSON.stringify(notes, null, 2)}</pre>
}
`.trim();

const client = `'use client'

import { createClient } from '@/lib/supabase/client'
import { useEffect, useState } from 'react'

export default function Page() {
  const [notes, setNotes] = useState<any[] | null>(null)
  const supabase = createClient()

  useEffect(() => {
    const getData = async () => {
      const { data } = await supabase.from('notes').select()
      setNotes(data)
    }
    getData()
  }, [])

  return <pre>{JSON.stringify(notes, null, 2)}</pre>
}
`.trim();

export function FetchDataSteps() {
  return (
    <ol className="flex flex-col gap-6">
      <TutorialStep title="테이블을 만들고 데이터 추가하기">
        <p>
          Supabase 프로젝트의{" "}
          <a
            href="https://supabase.com/dashboard/project/_/editor"
            className="font-bold text-foreground/80 hover:underline"
            target="_blank"
            rel="noreferrer"
          >
            Table Editor
          </a>
          로 이동해 테이블을 만들고 예시 데이터를 추가하세요. 아이디어가
          떠오르지 않는다면 아래 내용을{" "}
          <a
            href="https://supabase.com/dashboard/project/_/sql/new"
            className="font-bold text-foreground/80 hover:underline"
            target="_blank"
            rel="noreferrer"
          >
            SQL Editor
          </a>
          에 붙여넣고 RUN을 눌러보세요!
        </p>
        <CodeBlock code={create} />
      </TutorialStep>

      <TutorialStep title="Row Level Security(RLS) 활성화하기">
        <p>
          Supabase는 기본적으로 Row Level Security(RLS)를 활성화합니다.{" "}
          <code>notes</code> 테이블에서 데이터를 조회하려면 정책(policy)을
          추가해야 합니다.{" "}
          <a
            href="https://supabase.com/dashboard/project/_/editor"
            className="font-bold text-foreground/80 hover:underline"
            target="_blank"
            rel="noreferrer"
          >
            Table Editor
          </a>{" "}
          또는{" "}
          <a
            href="https://supabase.com/dashboard/project/_/sql/new"
            className="font-bold text-foreground/80 hover:underline"
            target="_blank"
            rel="noreferrer"
          >
            SQL Editor
          </a>
          에서 설정할 수 있습니다.
        </p>
        <p>예를 들어 아래 SQL로 공개 읽기 권한을 허용할 수 있습니다:</p>
        <CodeBlock code={rls} />
        <p>
          RLS에 대해 더 알고 싶다면{" "}
          <a
            href="https://supabase.com/docs/guides/auth/row-level-security"
            className="font-bold text-foreground/80 hover:underline"
            target="_blank"
            rel="noreferrer"
          >
            Supabase 문서
          </a>
          를 참고하세요.
        </p>
      </TutorialStep>

      <TutorialStep title="Next.js에서 Supabase 데이터 조회하기">
        <p>
          Async Server Component에서 Supabase 클라이언트를 만들어 데이터를
          조회하려면{" "}
          <span className="relative rounded border bg-muted px-[0.3rem] py-[0.2rem] font-mono text-xs font-medium text-secondary-foreground">
            /app/notes/page.tsx
          </span>{" "}
          파일을 새로 만들고 아래 내용을 추가하세요.
        </p>
        <CodeBlock code={server} />
        <p>또는 Client Component로도 구현할 수 있습니다.</p>
        <CodeBlock code={client} />
      </TutorialStep>

      <TutorialStep title="Supabase UI 라이브러리 둘러보기">
        <p>
          <a
            href="https://supabase.com/ui"
            className="font-bold text-foreground/80 hover:underline"
          >
            Supabase UI library
          </a>
          에서 다양한 블록을 설치해보세요. 예를 들어 아래 명령으로 Realtime Chat
          블록을 설치할 수 있습니다:
        </p>
        <CodeBlock
          code={
            "npx shadcn@latest add https://supabase.com/ui/r/realtime-chat-nextjs.json"
          }
        />
      </TutorialStep>

      <TutorialStep title="주말 동안 만들어서 수백만 사용자까지 확장하세요!">
        <p>이제 여러분의 서비스를 세상에 선보일 준비가 되었습니다! 🚀</p>
      </TutorialStep>
    </ol>
  );
}
