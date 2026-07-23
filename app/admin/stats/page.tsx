import { Card, CardContent } from "@/components/ui/card";
import { mockAdminMonthlyStats } from "@/lib/mock/admin";

const CHART_WIDTH = 600;
const CHART_HEIGHT = 200;
const CHART_PADDING = 24;

/** month별 (x, y) 좌표를 계산해 SVG polyline/점 좌표 문자열을 만든다 */
function buildLinePoints(values: number[], maxValue: number): string {
  const innerWidth = CHART_WIDTH - CHART_PADDING * 2;
  const innerHeight = CHART_HEIGHT - CHART_PADDING * 2;
  const stepX = values.length > 1 ? innerWidth / (values.length - 1) : 0;

  return values
    .map((value, index) => {
      const x = CHART_PADDING + stepX * index;
      const y = CHART_PADDING + innerHeight - (value / maxValue) * innerHeight;
      return `${x},${y}`;
    })
    .join(" ");
}

function getPointCoords(values: number[], maxValue: number) {
  const innerWidth = CHART_WIDTH - CHART_PADDING * 2;
  const innerHeight = CHART_HEIGHT - CHART_PADDING * 2;
  const stepX = values.length > 1 ? innerWidth / (values.length - 1) : 0;

  return values.map((value, index) => ({
    x: CHART_PADDING + stepX * index,
    y: CHART_PADDING + innerHeight - (value / maxValue) * innerHeight,
    value,
  }));
}

/**
 * 관리자 통계 분석 화면 (F016)
 * - 월별 신규 모임/사용자 추이를 선 그래프로 보여준다. 순수 SVG로 구현(추가 차트 라이브러리 없이).
 * - 실제 데이터 연동은 Task 016-1에서 진행.
 */
export default function AdminStatsPage() {
  const newGroupsValues = mockAdminMonthlyStats.map((stat) => stat.newGroups);
  const newUsersValues = mockAdminMonthlyStats.map((stat) => stat.newUsers);
  const maxValue = Math.max(...newGroupsValues, ...newUsersValues);

  const groupsLinePoints = buildLinePoints(newGroupsValues, maxValue);
  const usersLinePoints = buildLinePoints(newUsersValues, maxValue);
  const groupsPoints = getPointCoords(newGroupsValues, maxValue);
  const usersPoints = getPointCoords(newUsersValues, maxValue);

  const monthLabelX = (index: number) => {
    const innerWidth = CHART_WIDTH - CHART_PADDING * 2;
    const stepX =
      mockAdminMonthlyStats.length > 1
        ? innerWidth / (mockAdminMonthlyStats.length - 1)
        : 0;
    return CHART_PADDING + stepX * index;
  };

  return (
    <div className="flex flex-col gap-4">
      <div>
        <h1 className="text-2xl font-bold">통계 분석</h1>
        <p className="text-muted-foreground">
          월별 신규 모임·신규 사용자 추이를 확인합니다.
        </p>
      </div>

      <Card>
        <CardContent className="flex flex-col gap-4 p-5">
          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <span className="size-2 rounded-full bg-blue-600" />
              신규 모임
            </span>
            <span className="flex items-center gap-1">
              <span className="size-2 rounded-full bg-emerald-600" />
              신규 사용자
            </span>
          </div>
          <svg
            viewBox={`0 0 ${CHART_WIDTH} ${CHART_HEIGHT}`}
            className="w-full"
            role="img"
            aria-label="월별 신규 모임·신규 사용자 추이 선 그래프"
          >
            {/* 신규 모임 선 */}
            <polyline
              points={groupsLinePoints}
              fill="none"
              stroke="rgb(37 99 235)"
              strokeWidth={2}
            />
            {groupsPoints.map((point, index) => (
              <circle
                key={`group-${mockAdminMonthlyStats[index].month}`}
                cx={point.x}
                cy={point.y}
                r={4}
                fill="rgb(37 99 235)"
              >
                <title>{`신규 모임 ${point.value}개`}</title>
              </circle>
            ))}

            {/* 신규 사용자 선 */}
            <polyline
              points={usersLinePoints}
              fill="none"
              stroke="rgb(5 150 105)"
              strokeWidth={2}
            />
            {usersPoints.map((point, index) => (
              <circle
                key={`user-${mockAdminMonthlyStats[index].month}`}
                cx={point.x}
                cy={point.y}
                r={4}
                fill="rgb(5 150 105)"
              >
                <title>{`신규 사용자 ${point.value}명`}</title>
              </circle>
            ))}

            {/* 월 레이블 */}
            {mockAdminMonthlyStats.map((stat, index) => (
              <text
                key={stat.month}
                x={monthLabelX(index)}
                y={CHART_HEIGHT - 4}
                textAnchor="middle"
                className="fill-muted-foreground text-[10px]"
              >
                {stat.month}
              </text>
            ))}
          </svg>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {mockAdminMonthlyStats.map((stat) => (
          <Card key={stat.month}>
            <CardContent className="flex flex-col gap-1 p-4">
              <span className="text-sm text-muted-foreground">
                {stat.month}
              </span>
              <span className="text-sm">신규 모임 {stat.newGroups}개</span>
              <span className="text-sm">신규 사용자 {stat.newUsers}명</span>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
