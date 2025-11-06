"use client";

import { useEffect, useState } from "react";

type ProviderKey = {
  provider: string;
  key: string;
};

export default function SettingsPage() {
  const [keys, setKeys] = useState<Record<string, string>>({});

  useEffect(() => {
    const saved = localStorage.getItem("ai-travel-planner:keys");
    if (saved) setKeys(JSON.parse(saved));
  }, []);

  const updateKey = (provider: string, value: string) => {
    const next = { ...keys, [provider]: value };
    setKeys(next);
    localStorage.setItem("ai-travel-planner:keys", JSON.stringify(next));
  };

  const providers: ProviderKey[] = [
    { provider: "LLM_PROVIDER", key: "LLM_API_KEY" },
    { provider: "MAP_PROVIDER", key: "MAP_API_KEY" },
    { provider: "ASR_PROVIDER", key: "ASR_API_KEY" },
  ];

  return (
    <section>
      <h1 style={{ fontSize: 20, marginBottom: 8 }}>设置（密钥与提供商）</h1>
      <p style={{ marginBottom: 12 }}>
        请不要将任何 API Key 写入代码仓库。此处仅做本地保存（浏览器 LocalStorage）。
      </p>
      {providers.map((p) => (
        <div key={p.key} style={{ marginBottom: 12 }}>
          <label style={{ display: "block", marginBottom: 4 }}>{p.provider}</label>
          <input
            type="text"
            placeholder={`例如 bailian / amap / xunfei`}
            defaultValue={keys[p.provider] || ""}
            onChange={(e) => updateKey(p.provider, e.target.value)}
            style={{ width: 360, padding: 6 }}
          />
          <label style={{ display: "block", marginTop: 8 }}>{p.key}</label>
          <input
            type="password"
            placeholder={`输入 ${p.key}`}
            defaultValue={keys[p.key] || ""}
            onChange={(e) => updateKey(p.key, e.target.value)}
            style={{ width: 360, padding: 6 }}
          />
        </div>
      ))}
      <p style={{ color: "#666" }}>
        后续将通过后端安全存储与云端同步，当前仅做前端演示用途。
      </p>
    </section>
  );
}