export default function GroupNewPage() {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-2xl font-bold">모임 만들기</h1>
      <p className="text-muted-foreground">
        제목, 유형, 장소, 정원, 반복 규칙을 입력해 모임을 등록합니다.
      </p>
    </div>
  );
}
