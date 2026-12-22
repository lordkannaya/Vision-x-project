
import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Image,
  Video,
  MessageSquare,
  Search,
  Trash2,
  Clock,
  Filter,
  History,
  X,
  CheckCircle2,
  RefreshCw,
} from "lucide-react";

interface AnalysisHistoryItem {
  id: string;
  type: "Image" | "Video" | "AI Chat";
  fileName: string;
  status: string;
  createdAt: string;
}

const HISTORY_KEY = "visionx-analysis-history";

type FilterType = "All" | "Image" | "Video" | "AI Chat";

function AnalysisHistory() {
  const [history, setHistory] = useState<AnalysisHistoryItem[]>([]);
  const [filter, setFilter] = useState<FilterType>("All");
  const [search, setSearch] = useState("");
  const [showClearConfirm, setShowClearConfirm] = useState(false);
  const [selectedDelete, setSelectedDelete] = useState<string | null>(null);

  // Validate history data
  const isValidHistoryItem = (item: any): item is AnalysisHistoryItem => {
    return (
      item &&
      typeof item.id === "string" &&
      ["Image", "Video", "AI Chat"].includes(item.type) &&
      typeof item.fileName === "string" &&
      typeof item.createdAt === "string"
    );
  };

  // Load history from localStorage
  const loadHistory = () => {
    try {
      const saved = localStorage.getItem(HISTORY_KEY);
      const parsed = saved ? JSON.parse(saved) : [];

      const validHistory = Array.isArray(parsed)
        ? parsed.filter(isValidHistoryItem)
        : [];

      setHistory(validHistory);
    } catch (error) {
      console.error("History loading failed:", error);
      setHistory([]);
    }
  };

  useEffect(() => {
    loadHistory();

    const handleStorage = () => loadHistory();
    const handleHistoryUpdate = () => loadHistory();

    window.addEventListener("storage", handleStorage);
    window.addEventListener("visionx-history-updated", handleHistoryUpdate);

    return () => {
      window.removeEventListener("storage", handleStorage);
      window.removeEventListener("visionx-history-updated", handleHistoryUpdate);
    };
  }, []);

  // Save history with error handling
  const saveHistory = (updated: AnalysisHistoryItem[]) => {
    try {
      localStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
      setHistory(updated);

      window.dispatchEvent(new Event("visionx-history-updated"));
      return true;
    } catch (error) {
      console.error("History saving failed:", error);
      alert("Unable to update history. Please try again.");
      return false;
    }
  };

  // Filter, search and sort latest first
  const filteredHistory = useMemo(() => {
    const searchTerm = search.toLowerCase().trim();

    return [...history]
      .sort(
        (a, b) =>
          new Date(b.createdAt).getTime() -
          new Date(a.createdAt).getTime()
      )
      .filter((item) => {
        const matchesFilter =
          filter === "All" || item.type === filter;

        const matchesSearch =
          item.fileName.toLowerCase().includes(searchTerm) ||
          item.type.toLowerCase().includes(searchTerm);

        return matchesFilter && matchesSearch;
      });
  }, [history, filter, search]);

  // Delete individual record
  const deleteRecord = (id: string) => {
    const updated = history.filter((item) => item.id !== id);

    if (saveHistory(updated)) {
      setSelectedDelete(null);
    }
  };

  // Clear all history
  const clearHistory = () => {
    if (saveHistory([])) {
      setShowClearConfirm(false);
    }
  };

  // Format date
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);

    if (Number.isNaN(date.getTime())) return "Unknown date";

    return date.toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getIcon = (type: AnalysisHistoryItem["type"]) => {
    if (type === "Image") return Image;
    if (type === "Video") return Video;
    return MessageSquare;
  };

  const getColor = (type: AnalysisHistoryItem["type"]) => {
    if (type === "Image") return "var(--vx-accent)";
    if (type === "Video") return "var(--vx-secondary)";
    return "var(--vx-accent)";
  };

  const counts = {
    All: history.length,
    Image: history.filter((item) => item.type === "Image").length,
    Video: history.filter((item) => item.type === "Video").length,
    "AI Chat": history.filter((item) => item.type === "AI Chat").length,
  };

  const filters: FilterType[] = ["All", "Image", "Video", "AI Chat"];

  return (
    <div className="vx-history-page">
      <style>{`
        .vx-history-page {
          min-height: 100vh;
          padding: 30px;
          color: var(--vx-text);
          background: var(--vx-page-bg);
        }

        .vx-history-page * {
          box-sizing: border-box;
        }

        .vx-history-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 18px;
          margin-bottom: 28px;
        }

        .vx-history-header h1 {
          font-size: 30px;
          margin: 0;
          font-weight: 750;
          letter-spacing: -1px;
        }

        .vx-history-gradient {
          color: var(--vx-accent);
        }

        .vx-history-header p {
          color: var(--vx-muted);
          font-size: 13px;
          margin-top: 9px;
        }

        .vx-history-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          border: 1px solid rgba(193,124,112,.25);
          background: rgba(185,110,98,.10);
          color: var(--vx-danger-soft);
          padding: 11px 15px;
          border-radius: 11px;
          cursor: pointer;
          font-size: 12px;
          font-weight: 650;
          transition: .25s ease;
        }

        .vx-history-btn:hover {
          background: rgba(185,110,98,.2);
          transform: translateY(-2px);
        }

        .vx-history-stats {
          display: grid;
          grid-template-columns: repeat(4,minmax(0,1fr));
          gap: 16px;
          margin-bottom: 24px;
        }

        .vx-history-stat {
          padding: 20px;
          border: 1px solid rgba(194,151,109,.14);
          border-radius: 12px;
          background: var(--vx-surface);
          transition: transform .2s ease, border-color .2s ease;
        }

        .vx-history-stat:hover {
          transform: translateY(-2px);
          border-color: rgba(194,151,109,.5);
        }

        .vx-history-stat-icon {
          width: 40px;
          height: 40px;
          border-radius: 11px;
          display: grid;
          place-items: center;
          margin-bottom: 15px;
        }

        .vx-history-stat h2 {
          margin: 0;
          font-size: 26px;
        }

        .vx-history-stat p {
          margin: 6px 0 0;
          font-size: 12px;
          color: var(--vx-muted);
        }

        .vx-history-panel {
          padding: 22px;
          border: 1px solid rgba(194,151,109,.14);
          border-radius: 12px;
          background: var(--vx-surface);
        }

        .vx-history-toolbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 14px;
          margin-bottom: 22px;
        }

        .vx-history-filters {
          display: flex;
          gap: 8px;
          flex-wrap: wrap;
        }

        .vx-filter-btn {
          padding: 9px 13px;
          border-radius: 9px;
          border: 1px solid var(--vx-border-strong);
          background: var(--vx-surface-raised);
          color: var(--vx-muted);
          cursor: pointer;
          font-size: 11px;
          transition: .25s ease;
        }

        .vx-filter-btn.active {
          color: var(--vx-text);
          background: var(--vx-brand-button);
          border-color: var(--vx-brand-fill);
        }

        .vx-history-search {
          display: flex;
          align-items: center;
          gap: 9px;
          min-width: 230px;
          padding: 10px 13px;
          border: 1px solid var(--vx-border-strong);
          border-radius: 10px;
          background: var(--vx-surface);
          color: var(--vx-accent);
        }

        .vx-history-search input {
          width: 100%;
          border: none;
          outline: none;
          background: transparent;
          color: var(--vx-text);
          font-size: 12px;
        }

        .vx-history-search input::placeholder {
          color: var(--vx-subtle);
        }

        .vx-history-record {
          display: flex;
          align-items: center;
          gap: 15px;
          padding: 17px;
          margin-bottom: 12px;
          border: 1px solid rgba(194,151,109,.10);
          border-radius: 13px;
          background: var(--vx-surface);
          transition: .3s ease;
        }

        .vx-history-record:hover {
          transform: translateX(2px);
          border-color: rgba(194,151,109,.4);
          background: var(--vx-surface-raised);
        }

        .vx-history-record-icon {
          width: 45px;
          height: 45px;
          min-width: 45px;
          display: grid;
          place-items: center;
          border-radius: 12px;
        }

        .vx-history-record-info {
          flex: 1;
          min-width: 0;
        }

        .vx-history-record-info strong {
          display: block;
          font-size: 13px;
          overflow-wrap: anywhere;
        }

        .vx-history-record-info p {
          margin: 6px 0 0;
          font-size: 11px;
          color: var(--vx-subtle);
        }

        .vx-history-meta {
          display: flex;
          align-items: center;
          gap: 6px;
          margin-top: 7px;
          color: var(--vx-subtle);
          font-size: 10px;
        }

        .vx-history-status {
          display: flex;
          align-items: center;
          gap: 5px;
          padding: 7px 10px;
          border-radius: 20px;
          color: var(--vx-secondary-soft);
          background: rgba(16,185,129,.10);
          font-size: 10px;
          white-space: nowrap;
        }

        .vx-history-delete {
          width: 36px;
          height: 36px;
          display: grid;
          place-items: center;
          border-radius: 9px;
          border: 1px solid rgba(193,124,112,.15);
          background: rgba(185,110,98,.07);
          color: var(--vx-danger);
          cursor: pointer;
          transition: .25s ease;
        }

        .vx-history-delete:hover {
          background: rgba(185,110,98,.2);
          transform: scale(1.08);
        }

        .vx-history-empty {
          text-align: center;
          padding: 65px 15px;
          color: var(--vx-muted);
        }

        .vx-history-empty-icon {
          width: 70px;
          height: 70px;
          display: grid;
          place-items: center;
          margin: 0 auto 18px;
          border-radius: 20px;
          color: var(--vx-accent);
          background: rgba(185,140,96,.12);
        }

        .vx-history-empty h3 {
          color: var(--vx-text-soft);
          margin: 0;
          font-size: 17px;
        }

        .vx-history-empty p {
          font-size: 12px;
          margin-top: 9px;
        }

        .vx-history-confirm {
          position: fixed;
          inset: 0;
          z-index: 1000;
          display: grid;
          place-items: center;
          padding: 20px;
          background: rgba(0,0,0,.72);
          backdrop-filter: none;
        }

        .vx-history-confirm-card {
          width: 100%;
          max-width: 380px;
          padding: 27px;
          border: 1px solid rgba(194,151,109,.25);
          border-radius: 12px;
          background: var(--vx-surface-raised);
          box-shadow: 0 14px 36px rgba(0,0,0,.35);
          text-align: center;
        }

        .vx-history-confirm-card h3 {
          margin: 14px 0 8px;
          color: var(--vx-text);
        }

        .vx-history-confirm-card p {
          color: var(--vx-muted);
          font-size: 12px;
          line-height: 1.6;
        }

        .vx-history-confirm-actions {
          display: flex;
          gap: 10px;
          margin-top: 22px;
        }

        .vx-history-confirm-actions button {
          flex: 1;
          padding: 11px;
          border-radius: 9px;
          border: 1px solid var(--vx-surface-hover);
          background: var(--vx-surface-raised);
          color: var(--vx-text);
          cursor: pointer;
        }

        .vx-history-confirm-actions .danger {
          background: var(--vx-danger-button);
          border-color: var(--vx-danger-button);
          color: var(--vx-danger-button-text);
        }

        @media(max-width:850px) {
          .vx-history-stats {
            grid-template-columns: repeat(2,minmax(0,1fr));
          }
        }

        @media(max-width:600px) {
          .vx-history-page {
            padding: 18px 13px;
          }

          .vx-history-header h1 {
            font-size: 25px;
          }

          .vx-history-panel {
            padding: 14px;
          }

          .vx-history-toolbar {
            align-items: stretch;
          }

          .vx-history-search {
            width: 100%;
          }

          .vx-history-record {
            gap: 10px;
            padding: 12px;
          }

          .vx-history-record-icon {
            width: 38px;
            height: 38px;
            min-width: 38px;
          }

          .vx-history-status {
            display: none;
          }
        }
      `}</style>

      {/* HEADER */}
      <motion.div
        className="vx-history-header"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div>
          <h1>
            Analysis <span className="vx-history-gradient">History</span>
          </h1>
          <p>Track and manage all your VisionX AI activities.</p>
        </div>

        <motion.button
          className="vx-history-btn"
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          onClick={() => setShowClearConfirm(true)}
          disabled={history.length === 0}
          style={{
            opacity: history.length === 0 ? 0.4 : 1,
            cursor: history.length === 0 ? "not-allowed" : "pointer",
          }}
        >
          <Trash2 size={15} />
          Clear All History
        </motion.button>
      </motion.div>

      {/* STAT CARDS */}
      <div className="vx-history-stats">
        {[
          {
            title: "Total Activities",
            value: counts.All,
            icon: History,
            color: "var(--vx-accent)",
          },
          {
            title: "Image Analyses",
            value: counts.Image,
            icon: Image,
            color: "var(--vx-accent)",
          },
          {
            title: "Video Analyses",
            value: counts.Video,
            icon: Video,
            color: "var(--vx-secondary)",
          },
          {
            title: "AI Chat Messages",
            value: counts["AI Chat"],
            icon: MessageSquare,
            color: "var(--vx-accent)",
          },
        ].map((item, index) => {
          const Icon = item.icon;

          return (
            <motion.div
              className="vx-history-stat"
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <div
                className="vx-history-stat-icon"
                style={{
                  color: item.color,
                  background: `${item.color}18`,
                }}
              >
                <Icon size={20} />
              </div>

              <h2>{item.value}</h2>
              <p>{item.title}</p>
            </motion.div>
          );
        })}
      </div>

      {/* HISTORY LIST */}
      <motion.section
        className="vx-history-panel"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <div className="vx-history-toolbar">
          <div className="vx-history-filters">
            {filters.map((item) => (
              <button
                key={item}
                className={`vx-filter-btn ${
                  filter === item ? "active" : ""
                }`}
                onClick={() => setFilter(item)}
              >
                {item} ({counts[item]})
              </button>
            ))}
          </div>

          <div className="vx-history-search">
            <Search size={16} />

            <input
              type="text"
              placeholder="Search history..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            {search && (
              <button
                onClick={() => setSearch("")}
                style={{
                  border: "none",
                  background: "transparent",
                  color: "var(--vx-accent)",
                  cursor: "pointer",
                }}
              >
                <X size={15} />
              </button>
            )}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 7,
            marginBottom: 17,
            color: "var(--vx-muted)",
            fontSize: 11,
          }}
        >
          <Filter size={13} />
          Showing {filteredHistory.length} of {history.length} activities
        </div>

        <AnimatePresence mode="popLayout">
          {filteredHistory.length > 0 ? (
            filteredHistory.map((item) => {
              const Icon = getIcon(item.type);
              const color = getColor(item.type);

              return (
                <motion.div
                  className="vx-history-record"
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ duration: 0.25 }}
                >
                  <div
                    className="vx-history-record-icon"
                    style={{
                      color,
                      background: `${color}18`,
                    }}
                  >
                    <Icon size={20} />
                  </div>

                  <div className="vx-history-record-info">
                    <strong>
                      {item.type === "AI Chat"
                        ? "AI Chat"
                        : `${item.type} Analysis`}
                    </strong>

                    <p title={item.fileName}>{item.fileName}</p>

                    <div className="vx-history-meta">
                      <Clock size={11} />
                      {formatDate(item.createdAt)}
                    </div>
                  </div>

                  <div className="vx-history-status">
                    <CheckCircle2 size={12} />
                    {item.status || "Completed"}
                  </div>

                  <button
                    className="vx-history-delete"
                    title="Delete record"
                    onClick={() => setSelectedDelete(item.id)}
                  >
                    <Trash2 size={15} />
                  </button>
                </motion.div>
              );
            })
          ) : (
            <motion.div
              className="vx-history-empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <div className="vx-history-empty-icon">
                <History size={32} />
              </div>

              <h3>
                {search || filter !== "All"
                  ? "No matching records"
                  : "No analysis history yet"}
              </h3>

              <p>
                {search || filter !== "All"
                  ? "Try changing your search or filter."
                  : "Your Image, Video and AI Chat activities will appear here."}
              </p>

              {(search || filter !== "All") && (
                <button
                  className="vx-filter-btn active"
                  style={{ marginTop: 15 }}
                  onClick={() => {
                    setSearch("");
                    setFilter("All");
                  }}
                >
                  <RefreshCw
                    size={12}
                    style={{
                      display: "inline",
                      marginRight: 5,
                    }}
                  />
                  Reset Filters
                </button>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.section>

      {/* DELETE CONFIRMATION */}
      <AnimatePresence>
        {(showClearConfirm || selectedDelete !== null) && (
          <motion.div
            className="vx-history-confirm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => {
              setShowClearConfirm(false);
              setSelectedDelete(null);
            }}
          >
            <motion.div
              className="vx-history-confirm-card"
              initial={{ scale: 0.85, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.85, y: 20 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div
                className="vx-history-empty-icon"
                style={{
                  color: "var(--vx-danger)",
                  background: "rgba(185,110,98,.12)",
                }}
              >
                <Trash2 size={28} />
              </div>

              <h3>
                {showClearConfirm
                  ? "Clear All History?"
                  : "Delete This Record?"}
              </h3>

              <p>
                {showClearConfirm
                  ? "This will permanently remove all saved analysis history from this browser."
                  : "Are you sure you want to delete this activity record?"}
              </p>

              <div className="vx-history-confirm-actions">
                <button
                  onClick={() => {
                    setShowClearConfirm(false);
                    setSelectedDelete(null);
                  }}
                >
                  Cancel
                </button>

                <button
                  className="danger"
                  onClick={() => {
                    if (showClearConfirm) {
                      clearHistory();
                    } else if (selectedDelete) {
                      deleteRecord(selectedDelete);
                    }
                  }}
                >
                  Delete
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default AnalysisHistory;
