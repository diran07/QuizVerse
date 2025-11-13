import React, { useState, useCallback, useEffect, useMemo } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { Award, Filter, Layers } from "lucide-react";

const Badge = ({ percent }) => {
  if (percent >= 85)
    return (
      <span className="px-3 py-1 text-sm rounded-md bg-green-100 text-green-700 font-semibold">
        Excellent
      </span>
    );
  if (percent >= 65)
    return (
      <span className="px-3 py-1 text-sm rounded-md bg-blue-100 text-blue-700 font-semibold">
        Good
      </span>
    );
  if (percent >= 45)
    return (
      <span className="px-3 py-1 text-sm rounded-md bg-yellow-100 text-yellow-700 font-semibold">
        Average
      </span>
    );
  return (
    <span className="px-3 py-1 text-sm rounded-md bg-red-100 text-red-700 font-semibold">
      Needs Work
    </span>
  );
};

const MyResult = ({ apiBase = "http://localhost:4000" }) => {
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedTechnology, setSelectedTechnology] = useState("all");
  const [technologies, setTechnologies] = useState([]);

  const getAuthHeader = useCallback(() => {
    const token =
      localStorage.getItem("token") ||
      localStorage.getItem("authToken") ||
      null;
    return token ? { Authorization: `Bearer ${token}` } : {};
  }, []);

  // Fetch filtered results
  useEffect(() => {
    let mounted = true;

    const fetchResults = async () => {
      setLoading(true);
      const q =
        selectedTechnology !== "all"
          ? `?technology=${encodeURIComponent(selectedTechnology)}`
          : "";

      try {
        const res = await axios.get(`${apiBase}/api/results${q}`, {
          headers: { "Content-Type": "application/json", ...getAuthHeader() },
        });

        if (!mounted) return;

        if (res.data.success) {
          setResults(res.data.results || []);
        }
      } catch (err) {
        toast.error("Failed to load results");
        setResults([]);
      } finally {
        setLoading(false);
      }
    };

    fetchResults();
    return () => (mounted = false);
  }, [apiBase, selectedTechnology, getAuthHeader]);

  // Fetch unique tech list
  useEffect(() => {
    const fetchTechs = async () => {
      try {
        const res = await axios.get(`${apiBase}/api/results`, {
          headers: { "Content-Type": "application/json", ...getAuthHeader() },
        });

        if (res.data.success) {
          const set = new Set();
          (res.data.results || []).forEach((r) => r.technology && set.add(r.technology));
          setTechnologies([...set]);
        }
      } catch (err) {}
    };

    fetchTechs();
  }, [apiBase, getAuthHeader]);

  const grouped = useMemo(() => {
    if (!Array.isArray(results)) return {};
    const map = {};
    results.forEach((r) => {
      const key = (r.title || "").split(" ")[0] || "General";
      if (!map[key]) map[key] = [];
      map[key].push(r);
    });
    return map;
  }, [results]);

  return (
    <div className="w-full min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <header className="flex items-center gap-3 mb-8">
          <Award className="text-indigo-600" size={32} />
          <h1 className="text-3xl font-bold text-gray-800">
            Quiz Performance Report
          </h1>
        </header>

        {/* Filters */}
        <div className="bg-white p-5 rounded-xl shadow-md mb-10 border">
          <div className="flex items-center gap-3 mb-3">
            <Filter size={20} className="text-gray-600" />
            <span classname="font-medium text-gray-700">
              Filter by Technology:
            </span>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setSelectedTechnology("all")}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition 
                ${
                  selectedTechnology === "all"
                    ? "bg-indigo-600 text-white"
                    : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                }`}
            >
              All
            </button>

            {technologies.map((tech) => (
              <button
                key={tech}
                onClick={() => setSelectedTechnology(tech)}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition 
                  ${
                    selectedTechnology === tech
                      ? "bg-indigo-600 text-white"
                      : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                  }`}
              >
                {tech.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        {loading ? (
          <div className="text-center py-16 text-lg text-gray-600">
            Loading results…
          </div>
        ) : (
          <>
            {Object.entries(grouped).map(([track, items]) => (
              <section key={track} className="mb-12">
                <div className="flex items-center gap-2 mb-4">
                  <Layers className="text-indigo-600" size={22} />
                  <h2 className="text-xl font-bold text-gray-800">
                    {track} Track
                  </h2>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  {items.map((item) => (
                    <ResultCard key={item._id} item={item} />
                  ))}
                </div>
              </section>
            ))}

            {!results?.length && (
              <div className="text-center py-20 text-gray-600 text-lg">
                No results yet. Take a quiz to see your progress here.
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

// Individual card
function ResultCard({ item }) {
  const percent = item.totalQuestions
    ? Math.round((item.correct / item.totalQuestions) * 100)
    : 0;

  const levelColor =
    item.level === "basic"
      ? "bg-green-500"
      : item.level === "intermediate"
      ? "bg-yellow-500"
      : "bg-purple-600";

  const levelLetter =
    item.level === "basic"
      ? "B"
      : item.level === "intermediate"
      ? "I"
      : "A";

  return (
    <div className="bg-white border rounded-xl shadow-sm hover:shadow-lg transition p-5">
      <div className="flex justify-between items-start">
        
        {/* Left Side */}
        <div className="flex items-center gap-4">
          <div
            className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-xl ${levelColor}`}
          >
            {levelLetter}
          </div>

          <div>
            <h3 className="text-lg font-bold text-gray-800">{item.title}</h3>
            <p className="text-sm text-gray-500">
              {item.totalQuestions} Questions • {item.technology.toUpperCase()}
            </p>
          </div>
        </div>

        {/* Badge */}
        <Badge percent={percent} />
      </div>

      {/* Stats */}
      <div className="mt-5 grid grid-cols-3 text-center text-sm">
        <div>
          <p className="text-gray-500">Correct</p>
          <p className="font-bold text-green-600">{item.correct}</p>
        </div>
        <div>
          <p className="text-gray-500">Wrong</p>
          <p className="font-bold text-red-600">{item.wrong}</p>
        </div>
        <div>
          <p className="text-gray-500">Score</p>
          <p className="font-bold text-indigo-600">{percent}%</p>
        </div>
      </div>
    </div>
  );
}

export default MyResult;
