"use client";

import { useEffect, useState } from "react";

type CategoryBreakdown = {
  category: string;
  count: number;
};

type AreaBreakdown = {
  areaId: string;
  count: number;
};

type TimeTrend = {
  timeBucket: string;
  count: number;
};

type AdminStats = {
  totalReports: number;
  publishedConcerns: number;
  categoryBreakdown: CategoryBreakdown[];
  areaBreakdown: AreaBreakdown[];
  timeTrends: TimeTrend[];
};

export default function AdminDashboard() {
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadStats() {
      try {
        const response = await fetch("/api/admin/stats");
        const data = await response.json();

        if (!response.ok) {
          setMessage(data.message || "Failed to load statistics");
          return;
        }

        setStats(data.stats);
      } catch {
        setMessage("Failed to connect to admin statistics");
      } finally {
        setLoading(false);
      }
    }

    loadStats();
  }, []);

  return (
    <main>
      <h1>Silent Witness Admin Dashboard</h1>

      <p>Welcome to the admin dashboard.</p>

      {loading && <p>Loading...</p>}

      {message && <p>{message}</p>}

      {stats && (
        <>
          <section>
            <h2>Overview</h2>

            <div>
              <h3>Total Reports</h3>
              <p>{stats.totalReports}</p>
            </div>

            <div>
              <h3>Published Concerns</h3>
              <p>{stats.publishedConcerns}</p>
            </div>
          </section>

          <section>
            <h2>Category Breakdown</h2>

            {stats.categoryBreakdown.map((item) => (
              <div key={item.category}>
                <strong>{item.category}</strong>
                <span> — {item.count}</span>
              </div>
            ))}
          </section>

          <section>
            <h2>Area Breakdown</h2>

            {stats.areaBreakdown.map((item) => (
              <div key={item.areaId}>
                <strong>{item.areaId}</strong>
                <span> — {item.count}</span>
              </div>
            ))}
          </section>

          <section>
            <h2>Time Trends</h2>

            {stats.timeTrends.map((item) => (
              <div key={item.timeBucket}>
                <strong>{item.timeBucket}</strong>
                <span> — {item.count}</span>
              </div>
            ))}
          </section>
        </>
      )}
    </main>
  );
}