
import { useEffect, useRef, useState } from "react";
import type { CSSProperties, DragEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Upload,
  Video,
  Trash2,
  RefreshCw,
  Sparkles,
  Play,
  CheckCircle,
  AlertCircle,
  Film,
  Zap,
  FileVideo,
  X,
  ScanLine,
} from "lucide-react";

interface AnalysisHistory {
  id: string;
  type: "Video";
  fileName: string;
  status: string;
  createdAt: string;
}

const HISTORY_KEY = "visionx-analysis-history";

const ALLOWED_EXTENSIONS = [
  "mp4",
  "webm",
  "mov",
  "m4v",
  "avi",
  "mkv",
];

function saveVideoHistory(fileName: string) {
  try {
    const saved = localStorage.getItem(HISTORY_KEY);
    const parsed = saved ? JSON.parse(saved) : [];

    const history: AnalysisHistory[] = Array.isArray(parsed)
      ? parsed
      : [];

    const newRecord: AnalysisHistory = {
      id: `video-${Date.now()}`,
      type: "Video",
      fileName,
      status: "Demo completed",
      createdAt: new Date().toISOString(),
    };

    localStorage.setItem(
      HISTORY_KEY,
      JSON.stringify([newRecord, ...history])
    );

    window.dispatchEvent(new Event("visionx-history-updated"));
  } catch (error) {
    console.error("Unable to save video history:", error);
  }
}

function VideoAnalyzer() {
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [fileName, setFileName] = useState("");
  const [loading, setLoading] = useState(false);
  const [analyzed, setAnalyzed] = useState(false);
  const [error, setError] = useState("");
  const [dragActive, setDragActive] = useState(false);
  const [progress, setProgress] = useState(0);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (videoUrl) {
        URL.revokeObjectURL(videoUrl);
      }

      if (timerRef.current !== null) {
        window.clearInterval(timerRef.current);
      }
    };
  }, [videoUrl]);

  const handleVideo = (file?: File) => {
    if (!file) return;

    setError("");
    setAnalyzed(false);
    setLoading(false);
    setProgress(0);

    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }

    const extension = file.name.split(".").pop()?.toLowerCase() || "";

    const validType =
      file.type.startsWith("video/") ||
      ALLOWED_EXTENSIONS.includes(extension);

    if (!validType) {
      setError(
        "Please select a valid video file (MP4, WEBM, MOV, AVI or MKV)."
      );
      return;
    }

    const newVideoUrl = URL.createObjectURL(file);

    setVideoUrl(newVideoUrl);
    setFileName(file.name);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragActive(false);
    handleVideo(e.dataTransfer.files[0]);
  };

  const removeVideo = () => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }

    setVideoUrl(null);
    setFileName("");
    setAnalyzed(false);
    setLoading(false);
    setProgress(0);
    setError("");

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const analyzeVideo = () => {
    if (!videoUrl || loading || analyzed) return;

    setLoading(true);
    setProgress(0);

    let currentProgress = 0;

    timerRef.current = window.setInterval(() => {
      currentProgress += 5;
      setProgress(Math.min(currentProgress, 100));

      if (currentProgress >= 100) {
        if (timerRef.current !== null) {
          window.clearInterval(timerRef.current);
          timerRef.current = null;
        }

        setLoading(false);
        setAnalyzed(true);
        saveVideoHistory(fileName);
      }
    }, 100);
  };

  return (
    <div style={pageStyle}>
      <div style={glowOne} />
      <div style={glowTwo} />

      <div style={contentStyle}>
        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          style={headerStyle}
        >
          <div style={eyebrowStyle}>
            <Sparkles size={14} />
            VISIONX INTELLIGENCE
          </div>

          <h1 style={titleStyle}>
            AI Video <span style={gradientText}>Analyzer</span>
          </h1>

          <p style={descriptionStyle}>
            Transform your videos into meaningful insights with
            intelligent video analysis.
          </p>

          <div style={headerTagsStyle}>
            <span style={tagStyle}>
              <Zap size={13} /> Smart Processing
            </span>
            <span style={tagStyle}>
              <Film size={13} /> Video Recognition
            </span>
          </div>
        </motion.div>

        {/* ERROR */}
        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              style={errorStyle}
            >
              <AlertCircle size={19} />
              <span>{error}</span>
              <button
                onClick={() => setError("")}
                style={closeErrorStyle}
              >
                <X size={16} />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* MAIN GRID */}
        <div style={gridStyle}>
          {/* UPLOAD CARD */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            style={cardStyle}
          >
            <div style={cardHeaderStyle}>
              <div style={iconBoxStyle}>
                <Upload size={21} color="var(--vx-accent-soft)" />
              </div>

              <div>
                <h3 style={cardTitleStyle}>Upload Video</h3>
                <p style={smallDescriptionStyle}>
                  Select your video file
                </p>
              </div>
            </div>

            <motion.div
              animate={{
                borderColor: dragActive ? "var(--vx-secondary)" : "var(--vx-border-strong)",
                scale: dragActive ? 1.02 : 1,
                background: dragActive
                  ? "rgba(34,211,238,0.10)"
                  : "rgba(185,140,96,0.06)",
              }}
              onDragEnter={(e) => {
                e.preventDefault();
                setDragActive(true);
              }}
              onDragOver={(e) => e.preventDefault()}
              onDragLeave={(e) => {
                e.preventDefault();
                setDragActive(false);
              }}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              style={uploadBoxStyle}
            >
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                style={uploadIconStyle}
              >
                <Video size={38} color="var(--vx-accent)" />
              </motion.div>

              <h3 style={uploadTitleStyle}>
                {dragActive ? "Drop your video here" : "Drag & Drop Video"}
              </h3>

              <p style={smallDescriptionStyle}>
                or click to browse files
              </p>

              <div style={formatBadgeStyle}>
                MP4 · WEBM · MOV · M4V · AVI · MKV
              </div>

              <p style={uploadHintStyle}>
                No frontend file-size limit
              </p>
            </motion.div>

            <input
              ref={fileInputRef}
              type="file"
              accept="video/*,.mp4,.webm,.mov,.m4v,.avi,.mkv"
              hidden
              onChange={(e) => {
                handleVideo(e.target.files?.[0]);
                e.target.value = "";
              }}
            />

            <motion.button
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => fileInputRef.current?.click()}
              style={primaryButton}
            >
              <Upload size={17} />
              Choose Video
            </motion.button>
          </motion.div>

          {/* PREVIEW CARD */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            style={cardStyle}
          >
            <div style={cardHeaderStyle}>
              <div style={iconBoxBlueStyle}>
                <Play size={21} color="var(--vx-secondary)" />
              </div>

              <div>
                <h3 style={cardTitleStyle}>Video Preview</h3>
                <p style={smallDescriptionStyle}>
                  Preview your selected video
                </p>
              </div>
            </div>

            <div style={previewStyle}>
              <AnimatePresence mode="wait">
                {videoUrl ? (
                  <motion.video
                    key={videoUrl}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    src={videoUrl}
                    controls
                    style={videoStyle}
                  />
                ) : (
                  <motion.div
                    key="empty"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    style={emptyPreviewStyle}
                  >
                    <div style={emptyIconStyle}>
                      <FileVideo size={42} />
                    </div>
                    <h4 style={{ margin: "12px 0 5px" }}>
                      No Video Selected
                    </h4>
                    <p style={smallDescriptionStyle}>
                      Your video preview will appear here.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {videoUrl && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <p style={fileNameStyle}>
                  <FileVideo size={15} />
                  <span>{fileName}</span>
                </p>

                <div style={buttonRowStyle}>
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    style={secondaryButton}
                  >
                    <RefreshCw size={15} />
                    Change
                  </button>

                  <button
                    onClick={removeVideo}
                    style={deleteButton}
                  >
                    <Trash2 size={15} />
                    Remove
                  </button>
                </div>
              </motion.div>
            )}
          </motion.div>
        </div>

        {/* ANALYSIS SECTION */}
        <AnimatePresence>
          {videoUrl && (
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 15 }}
              transition={{ duration: 0.4 }}
              style={analysisCardStyle}
            >
              <div style={analysisHeaderStyle}>
                <div style={analysisIconStyle}>
                  <Sparkles size={23} color="var(--vx-accent-soft)" />
                </div>

                <div>
                  <h3 style={cardTitleStyle}>Video Analysis</h3>
                  <p style={smallDescriptionStyle}>
                    Your video is ready for processing.
                  </p>
                </div>
              </div>

              {loading && (
                <div style={scannerStyle}>
                  <div style={scannerLineStyle} />
                  <ScanLine size={28} color="var(--vx-secondary)" />
                  <p style={smallDescriptionStyle}>
                    Processing video... {progress}%
                  </p>
                  <div style={progressTrackStyle}>
                    <motion.div
                      animate={{ width: `${progress}%` }}
                      transition={{ duration: 0.15 }}
                      style={progressBarStyle}
                    />
                  </div>
                </div>
              )}

              <motion.button
                whileHover={{ scale: loading || analyzed ? 1 : 1.02 }}
                whileTap={{ scale: loading || analyzed ? 1 : 0.97 }}
                onClick={analyzeVideo}
                disabled={loading || analyzed}
                style={{
                  ...primaryButton,
                  maxWidth: 230,
                  opacity: loading || analyzed ? 0.65 : 1,
                  cursor: loading || analyzed ? "not-allowed" : "pointer",
                }}
              >
                {loading ? (
                  <RefreshCw size={17} className="video-spin-icon" />
                ) : analyzed ? (
                  <CheckCircle size={17} />
                ) : (
                  <Sparkles size={17} />
                )}

                {loading
                  ? "Analyzing..."
                  : analyzed
                    ? "Analysis Completed"
                    : "Analyze Video"}
              </motion.button>

              {analyzed && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  style={resultStyle}
                >
                  <div style={successHeadingStyle}>
                    <CheckCircle size={21} />
                    <h3 style={{ margin: 0 }}>
                      Video Processing Completed!
                    </h3>
                  </div>

                  <p style={resultTextStyle}>
                    <strong>File:</strong> {fileName}
                  </p>

                  <p style={resultTextStyle}>
                    Your video was uploaded and previewed successfully.
                    Real AI video analysis requires backend API integration.
                  </p>

                  <div style={savedMessageStyle}>
                    <CheckCircle size={15} />
                    Analysis history saved successfully!
                  </div>
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* BOTTOM INFO */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          style={infoCardStyle}
        >
          <div style={infoIconStyle}>
            <Zap size={19} color="#c8a265" />
          </div>

          <div>
            <h4 style={{ margin: "0 0 5px", color: "var(--vx-text-soft)" }}>
              Intelligent Video Processing
            </h4>
            <p style={smallDescriptionStyle}>
              Upload and preview videos in VisionX. Connect a backend
              AI service to enable real video recognition and analysis.
            </p>
          </div>
        </motion.div>
      </div>

      <style>
        {`
          @keyframes videoScan {
            0% { transform: translateY(-100%); }
            100% { transform: translateY(300px); }
          }

          @keyframes videoSpin {
            to { transform: rotate(360deg); }
          }

          .video-spin-icon {
            animation: videoSpin 1s linear infinite;
          }

          button {
            transition: all 0.2s ease;
          }

          button:focus-visible {
            outline: 2px solid var(--vx-secondary);
            outline-offset: 3px;
          }
        `}
      </style>
    </div>
  );
}

// -------------------- STYLES --------------------

const pageStyle: CSSProperties = {
  minHeight: "100vh",
  padding: "32px",
  background:
    "var(--vx-page-bg)",
  color: "var(--vx-text)",
  position: "relative",
  overflow: "hidden",
};

const contentStyle: CSSProperties = {
  maxWidth: 1250,
  margin: "0 auto",
  position: "relative",
  zIndex: 1,
};

const glowOne: CSSProperties = {
  position: "absolute",
  width: 280,
  height: 280,
  borderRadius: "50%",
  background: "rgba(185,140,96,0.10)",
  filter: "blur(100px)",
  top: 100,
  left: -100,
  pointerEvents: "none",
};

const glowTwo: CSSProperties = {
  position: "absolute",
  width: 280,
  height: 280,
  borderRadius: "50%",
  background: "rgba(34,211,238,0.08)",
  filter: "blur(100px)",
  right: -100,
  bottom: 100,
  pointerEvents: "none",
};

const headerStyle: CSSProperties = {
  marginBottom: 30,
};

const eyebrowStyle: CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: 8,
  color: "var(--vx-accent-soft)",
  fontSize: 11,
  letterSpacing: 2,
  fontWeight: 800,
};

const titleStyle: CSSProperties = {
  fontSize: "clamp(27px, 4vw, 36px)",
  fontWeight: 800,
  margin: "12px 0 8px",
  letterSpacing: -1,
};

const gradientText: CSSProperties = {
  background: "var(--vx-brand-fill)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
};

const descriptionStyle: CSSProperties = {
  color: "var(--vx-muted)",
  fontSize: 13,
  lineHeight: 1.7,
  margin: 0,
};

const headerTagsStyle: CSSProperties = {
  display: "flex",
  flexWrap: "wrap",
  gap: 10,
  marginTop: 18,
};

const tagStyle: CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  gap: 6,
  padding: "7px 11px",
  borderRadius: 20,
  background: "rgba(185,140,96,0.12)",
  border: "1px solid rgba(194,151,109,0.2)",
  color: "var(--vx-accent-soft)",
  fontSize: 11,
};

const gridStyle: CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,350px),1fr))",
  gap: 22,
};

const cardStyle: CSSProperties = {
  background: "var(--vx-surface)",
  border: "1px solid rgba(185,140,96,0.25)",
  borderRadius: 20,
  padding: 24,
  boxShadow: "0 15px 40px rgba(0,0,0,0.18)",
  minWidth: 0,
};

const cardHeaderStyle: CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: 13,
  marginBottom: 22,
};

const iconBoxStyle: CSSProperties = {
  width: 43,
  height: 43,
  borderRadius: 13,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  background: "rgba(185,140,96,0.15)",
  border: "1px solid rgba(194,151,109,0.2)",
};

const iconBoxBlueStyle: CSSProperties = {
  ...iconBoxStyle,
  background: "rgba(56,189,248,0.12)",
  border: "1px solid rgba(56,189,248,0.2)",
};

const cardTitleStyle: CSSProperties = {
  fontSize: 16,
  fontWeight: 700,
  margin: 0,
  color: "var(--vx-text)",
};

const smallDescriptionStyle: CSSProperties = {
  color: "var(--vx-muted)",
  fontSize: 12,
  lineHeight: 1.6,
  margin: "5px 0 0",
};

const uploadBoxStyle: CSSProperties = {
  border: "2px dashed var(--vx-border-strong)",
  borderRadius: 17,
  padding: "38px 15px",
  textAlign: "center",
  cursor: "pointer",
  minHeight: 220,
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  gap: 9,
};

const uploadIconStyle: CSSProperties = {
  width: 68,
  height: 68,
  borderRadius: 20,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  background: "rgba(185,140,96,0.15)",
  marginBottom: 5,
};

const uploadTitleStyle: CSSProperties = {
  fontSize: 15,
  margin: 0,
  color: "var(--vx-text)",
};

const formatBadgeStyle: CSSProperties = {
  marginTop: 7,
  padding: "7px 10px",
  borderRadius: 20,
  background: "rgba(34,211,238,0.08)",
  color: "var(--vx-secondary-soft)",
  fontSize: 10,
};

const uploadHintStyle: CSSProperties = {
  color: "var(--vx-subtle)",
  fontSize: 10,
  margin: "4px 0 0",
};

const primaryButton: CSSProperties = {
  width: "100%",
  marginTop: 20,
  padding: 13,
  border: "none",
  borderRadius: 11,
  color: "var(--vx-text)",
  background: "var(--vx-brand-button)",
  fontWeight: 700,
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: 9,
  boxShadow: "0 7px 20px rgba(113,56,212,0.2)",
};

const previewStyle: CSSProperties = {
  minHeight: 260,
  borderRadius: 15,
  background: "var(--vx-surface-raised)",
  border: "1px solid var(--vx-border)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  overflow: "hidden",
};

const videoStyle: CSSProperties = {
  width: "100%",
  maxHeight: 320,
  objectFit: "contain",
};

const emptyPreviewStyle: CSSProperties = {
  textAlign: "center",
  color: "var(--vx-muted)",
  padding: 20,
};

const emptyIconStyle: CSSProperties = {
  width: 75,
  height: 75,
  borderRadius: 22,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  background: "rgba(185,140,96,0.12)",
  color: "var(--vx-accent)",
  margin: "0 auto",
};

const fileNameStyle: CSSProperties = {
  color: "var(--vx-accent-soft)",
  fontSize: 12,
  marginTop: 15,
  display: "flex",
  alignItems: "center",
  gap: 8,
  wordBreak: "break-all",
};

const buttonRowStyle: CSSProperties = {
  display: "flex",
  gap: 10,
  marginTop: 12,
};

const secondaryButton: CSSProperties = {
  flex: 1,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: 7,
  padding: 11,
  border: "1px solid var(--vx-border-strong)",
  borderRadius: 10,
  background: "var(--vx-surface-raised)",
  color: "var(--vx-text)",
  cursor: "pointer",
  fontSize: 12,
};

const deleteButton: CSSProperties = {
  ...secondaryButton,
  border: "1px solid rgba(185,110,98,0.3)",
  background: "rgba(127,29,29,0.2)",
  color: "var(--vx-danger-soft)",
};

const errorStyle: CSSProperties = {
  padding: 13,
  background: "rgba(127,29,29,0.25)",
  border: "1px solid rgba(185,110,98,0.5)",
  borderRadius: 11,
  marginBottom: 20,
  color: "var(--vx-danger-soft)",
  display: "flex",
  alignItems: "center",
  gap: 10,
  fontSize: 13,
};

const closeErrorStyle: CSSProperties = {
  marginLeft: "auto",
  background: "transparent",
  border: "none",
  color: "var(--vx-danger-soft)",
  cursor: "pointer",
};

const analysisCardStyle: CSSProperties = {
  marginTop: 23,
  padding: 25,
  borderRadius: 20,
  background: "var(--vx-surface-raised)",
  border: "1px solid rgba(185,140,96,0.3)",
};

const analysisHeaderStyle: CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: 13,
  marginBottom: 20,
};

const analysisIconStyle: CSSProperties = {
  width: 46,
  height: 46,
  borderRadius: 14,
  background: "rgba(185,140,96,0.17)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};

const scannerStyle: CSSProperties = {
  position: "relative",
  overflow: "hidden",
  padding: 20,
  borderRadius: 13,
  background: "var(--vx-surface)",
  border: "1px solid var(--vx-border)",
  textAlign: "center",
  marginBottom: 18,
};

const scannerLineStyle: CSSProperties = {
  position: "absolute",
  top: 0,
  left: 0,
  width: "100%",
  height: 2,
  background: "linear-gradient(90deg,transparent,var(--vx-secondary),transparent)",
  animation: "videoScan 2s linear infinite",
  pointerEvents: "none",
};

const progressTrackStyle: CSSProperties = {
  height: 7,
  background: "var(--vx-surface-hover)",
  borderRadius: 10,
  overflow: "hidden",
  marginTop: 14,
};

const progressBarStyle: CSSProperties = {
  height: "100%",
  borderRadius: 10,
  background: "var(--vx-brand-fill)",
};

const resultStyle: CSSProperties = {
  marginTop: 20,
  padding: 19,
  borderRadius: 13,
  background: "var(--vx-surface)",
  border: "1px solid var(--vx-border)",
};

const successHeadingStyle: CSSProperties = {
  color: "var(--vx-success)",
  display: "flex",
  alignItems: "center",
  gap: 9,
};

const resultTextStyle: CSSProperties = {
  color: "var(--vx-text-soft)",
  fontSize: 13,
  lineHeight: 1.7,
  wordBreak: "break-word",
};

const savedMessageStyle: CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: 7,
  color: "var(--vx-success)",
  fontSize: 12,
  marginTop: 13,
};

const infoCardStyle: CSSProperties = {
  display: "flex",
  alignItems: "flex-start",
  gap: 14,
  padding: 19,
  marginTop: 23,
  borderRadius: 15,
  background: "rgba(185,140,96,0.07)",
  border: "1px solid rgba(185,140,96,0.17)",
};

const infoIconStyle: CSSProperties = {
  width: 38,
  height: 38,
  minWidth: 38,
  borderRadius: 11,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  background: "rgba(251,191,36,0.1)",
};

export default VideoAnalyzer;
