"use client";
import { useEffect, useState } from "react";

interface Task {
  id: number;
  title: string;
  description: string | null;
  completed: boolean;
}

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [title, setTitle] = useState("");

  const API = "http://localhost:3001/api/v1";

  const fetchTasks = async () => {
    try {
      const res = await fetch(`${API}/tasks`);
      if (!res.ok) throw new Error("Fetch failed");
      const data = await res.json();
      setTasks(data);
    } catch (e) {
      console.error("Could not fetch tasks:", e);
      setTasks([]);
    } finally {
      setLoading(false);
    }
  };

  const addTask = async () => {
    if (!title.trim()) return;
    try {
      await fetch(`${API}/tasks`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          task: { title: title.trim(), description: "Added from frontend", completed: false },
        }),
      });
      setTitle("");
      fetchTasks();
    } catch (e) {
      console.error("Create failed:", e);
    }
  };

  const deleteTask = async (id: number) => {
    try {
      await fetch(`${API}/tasks/${id}`, { method: "DELETE" });
      fetchTasks();
    } catch (e) {
      console.error("Delete failed:", e);
    }
  };

  useEffect(() => {
    fetchTasks();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (loading) return <p className="text-center text-gray-500 mt-10">Loading...</p>;

  return (
    <main className="p-8 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Görev Listesi (Rails API)</h1>

      <div className="flex gap-2 mb-6">
        <input
          className="flex-1 border rounded px-3 py-2"
          placeholder="Yeni görev başlığı"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button
          onClick={addTask}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Ekle
        </button>
      </div>

      <ul className="space-y-3">
        {tasks.length === 0 && <li className="text-gray-600">Görev yok.</li>}
        {tasks.map((task) => (
          <li key={task.id} className="flex items-center justify-between bg-white p-4 rounded shadow">
            <div>
              <h2 className="font-semibold">{task.title}</h2>
              {task.description && <p className="text-sm text-gray-600">{task.description}</p>}
            </div>
            <div className="flex items-center gap-3">
              <span className="text-sm text-gray-600">
                {task.completed ? "✅" : "⏳"}
              </span>
              <button
                onClick={() => deleteTask(task.id)}
                className="text-red-600 hover:text-red-800"
              >
                Sil
              </button>
            </div>
          </li>
        ))}
      </ul>
    </main>
  );
}
