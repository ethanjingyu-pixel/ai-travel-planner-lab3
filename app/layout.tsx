export const metadata = {
  title: "AI Travel Planner",
  description: "Web 版 AI 旅行规划师",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body style={{ fontFamily: 'system-ui, sans-serif', margin: 0 }}>
        <header style={{ padding: '12px 16px', borderBottom: '1px solid #eee' }}>
          <strong>AI Travel Planner</strong>
          <nav style={{ float: 'right' }}>
            <a href="/" style={{ marginRight: 12 }}>首页</a>
            <a href="/settings">设置</a>
          </nav>
        </header>
        <main style={{ padding: 16 }}>{children}</main>
        <footer style={{ padding: 16, borderTop: '1px solid #eee', color: '#666' }}>
          © {new Date().getFullYear()} AI Travel Planner
        </footer>
      </body>
    </html>
  );
}