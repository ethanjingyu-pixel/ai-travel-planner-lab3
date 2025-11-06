export default function HomePage() {
  return (
    <section>
      <h1 style={{ fontSize: 24, marginBottom: 8 }}>欢迎使用 AI 旅行规划师</h1>
      <p style={{ marginBottom: 12 }}>
        这是一个最小可运行的项目骨架。后续将集成：语音输入、行程规划、费用管理以及地图展示。
      </p>
      <ul>
        <li>前端：Next.js App Router</li>
        <li>后端：API 路由（/api/*）</li>
        <li>部署：Docker + GitHub Actions（草案）</li>
      </ul>
    </section>
  );
}