
import { useEffect, useRef, useState } from "react";
import type { CSSProperties, DragEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Upload,
  Image as ImageIcon,
  Trash2,
  RefreshCw,
  Sparkles,
  CheckCircle,
  AlertCircle,
  Scan,
  Zap,
  FileImage,
  X,
} from "lucide-react";

interface AnalysisHistory {
  id: string;
  type: "Image";
  fileName: string;
  status: string;
  createdAt: string;
}

const HISTORY_KEY = "visionx-analysis-history";
const MAX_FILE_SIZE = 50 * 1024 * 1024;

const ALLOWED_EXTENSIONS = [
  "jpg",
  "jpeg",
  "png",
  "webp",
  "gif",
  "bmp",
];

function saveImageHistory(fileName: string) {
  try {
    const saved = localStorage.getItem(HISTORY_KEY);
    const history: AnalysisHistory[] = saved
      ? JSON.parse(saved)
      : [];

    const newRecord: AnalysisHistory = {
      id: `image-${Date.now()}`,
      type: "Image",
      fileName,
      status: "Demo completed",
      createdAt: new Date().toISOString(),
    };

    localStorage.setItem(
      HISTORY_KEY,
      JSON.stringify([newRecord, ...history])
    );

    window.dispatchEvent(
      new Event("visionx-history-updated")
    );
  } catch (error) {
    console.error("Unable to save image history:", error);
  }
}

function ImageAnalyzer() {
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [fileName, setFileName] = useState("");
  const [fileSize, setFileSize] = useState("");
  const [loading, setLoading] = useState(false);
  const [analyzed, setAnalyzed] = useState(false);
  const [error, setError] = useState("");
  const [dragActive, setDragActive] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    return () => {
      if (imageUrl) {
        URL.revokeObjectURL(imageUrl);
      }
    };
  }, [imageUrl]);

  const handleImage = (file?: File) => {
    if (!file) return;

    setError("");

    const extension = file.name
      .split(".")
      .pop()
      ?.toLowerCase();

    const isImage =
      file.type.startsWith("image/") ||
      ALLOWED_EXTENSIONS.includes(extension || "");

    if (!isImage) {
      setError(
        "Please select a valid image file (JPG, PNG, WEBP, GIF, BMP)."
      );
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      setError("Image size must be less than 50MB.");
      return;
    }

    if (file.size === 0) {
      setError("Selected image is empty.");
      return;
    }

    const newImageUrl = URL.createObjectURL(file);

    setImageUrl(newImageUrl);
    setFileName(file.name);
    setFileSize((file.size / (1024 * 1024)).toFixed(2) + " MB");
    setAnalyzed(false);
    setLoading(false);
    setError("");
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragActive(false);
    handleImage(e.dataTransfer.files[0]);
  };

  const removeImage = () => {
    setImageUrl(null);
    setFileName("");
    setFileSize("");
    setAnalyzed(false);
    setLoading(false);
    setError("");

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const analyzeImage = () => {
    if (!imageUrl || loading || analyzed) return;

    setLoading(true);

    window.setTimeout(() => {
      setLoading(false);
      setAnalyzed(true);
      saveImageHistory(fileName);
    }, 2500);
  };

  return (
    <div style={pageStyle}>
      <div style={glowOne} />
      <div style={glowTwo} />

      {/* HEADER */}

      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        style={headerStyle}
      >
        <div>
          <div style={eyebrowStyle}>
            <Sparkles size={14} />
            VISIONX INTELLIGENCE
          </div>

          <h1 style={titleStyle}>
            AI Image <span style={gradientText}>Analyzer</span>
          </h1>

          <p style={descriptionStyle}>
            Transform your images into intelligent insights with VisionX.
          </p>
        </div>

        <motion.div
          animate={{
            rotate: [0, 8, -8, 0],
            scale: [1, 1.05, 1],
          }}
          transition={{ duration: 4, repeat: Infinity }}
          style={headerIcon}
        >
          <Scan size={32} color="var(--vx-accent-soft)" />
        </motion.div>
      </motion.div>

      {/* ERROR */}

      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -15, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10 }}
            style={errorStyle}
          >
            <AlertCircle size={19} />
            {error}

            <button
              onClick={() => setError("")}
              style={closeButton}
            >
              <X size={16} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MAIN GRID */}

      <div style={gridStyle}>
        {/* UPLOAD */}

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          whileHover={{ y: -5 }}
          style={cardStyle}
        >
          <div style={cardHeading}>
            <div style={iconBox}>
              <Upload size={21} color="var(--vx-accent)" />
            </div>

            <div>
              <h3 style={cardTitle}>Upload Image</h3>
              <p style={smallText}>Select your image file</p>
            </div>
          </div>

          <motion.div
            animate={{
              borderColor: dragActive ? "var(--vx-secondary)" : "var(--vx-border-strong)",
              backgroundColor: dragActive ? "var(--vx-surface-hover)" : "var(--vx-surface-raised)",
            }}
            onDragEnter={() => setDragActive(true)}
            onDragLeave={() => setDragActive(false)}
            onDragOver={(e) => e.preventDefault()}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            whileHover={{ scale: 1.015 }}
            whileTap={{ scale: 0.98 }}
            style={uploadBox}
          >
            <motion.div
              animate={{ y: [0, -9, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <div style={uploadIconCircle}>
                <Upload size={30} color="var(--vx-accent-soft)" />
              </div>
            </motion.div>

            <h3 style={{ margin: "18px 0 8px" }}>
              {dragActive
                ? "Drop your image here"
                : "Drag & Drop your image"}
            </h3>

            <p style={smallText}>
              or click to browse files
            </p>

            <div style={formatBadge}>
              JPG · JPEG · PNG · WEBP · GIF · BMP
            </div>

            <p style={{ ...smallText, marginTop: 15 }}>
              Maximum file size: 50MB
            </p>
          </motion.div>

          <input
            ref={fileInputRef}
            type="file"
            accept=".jpg,.jpeg,.png,.webp,.gif,.bmp,image/*"
            hidden
            onChange={(e) => {
              handleImage(e.target.files?.[0]);
              e.target.value = "";
            }}
          />

          <motion.button
            whileHover={{ scale: 1.025 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => fileInputRef.current?.click()}
            style={primaryButton}
          >
            <Upload size={17} />
            Choose Image
          </motion.button>
        </motion.div>

        {/* PREVIEW */}

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          whileHover={{ y: -5 }}
          style={cardStyle}
        >
          <div style={cardHeading}>
            <div style={iconBox}>
              <ImageIcon size={21} color="var(--vx-secondary)" />
            </div>

            <div>
              <h3 style={cardTitle}>Image Preview</h3>
              <p style={smallText}>Preview your selected image</p>
            </div>
          </div>

          <div style={previewBox}>
            <AnimatePresence mode="wait">
              {imageUrl ? (
                <motion.div
                  key={imageUrl}
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  style={previewContent}
                >
                  <img
                    src={imageUrl}
                    alt="Selected image"
                    style={imageStyle}
                  />

                  {loading && (
                    <motion.div
                      animate={{ y: ["-100%", "300%"] }}
                      transition={{
                        duration: 1.4,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                      style={scanLine}
                    />
                  )}
                </motion.div>
              ) : (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  style={emptyPreview}
                >
                  <ImageIcon size={48} color="var(--vx-subtle)" />
                  <p>No image selected</p>
                  <span style={smallText}>
                    Your preview will appear here
                  </span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {imageUrl && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div style={fileInfo}>
                <FileImage size={18} color="var(--vx-accent)" />

                <div style={{ minWidth: 0, flex: 1 }}>
                  <p style={fileNameStyle}>{fileName}</p>
                  <p style={smallText}>{fileSize}</p>
                </div>

                <CheckCircle size={19} color="var(--vx-success)" />
              </div>

              <div style={actionButtons}>
                <button
                  onClick={() => fileInputRef.current?.click()}
                  style={secondaryButton}
                >
                  <RefreshCw size={15} />
                  Change
                </button>

                <button
                  onClick={removeImage}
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

      {/* ANALYSIS */}

      <AnimatePresence>
        {imageUrl && (
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.45 }}
            style={analysisCard}
          >
            <div style={cardHeading}>
              <div style={iconBox}>
                <Sparkles size={22} color="var(--vx-accent-soft)" />
              </div>

              <div>
                <h3 style={cardTitle}>AI Image Analysis</h3>
                <p style={smallText}>
                  Intelligent image processing
                </p>
              </div>

              <div style={{ marginLeft: "auto" }}>
                <span style={statusBadge}>
                  {analyzed ? "Completed" : loading ? "Scanning" : "Ready"}
                </span>
              </div>
            </div>

            {!analyzed && (
              <>
                <p style={descriptionStyle}>
                  Your image is ready. Start the demo analysis process.
                </p>

                <motion.button
                  whileHover={{ scale: loading ? 1 : 1.025 }}
                  whileTap={{ scale: loading ? 1 : 0.97 }}
                  onClick={analyzeImage}
                  disabled={loading}
                  style={{
                    ...primaryButton,
                    width: "auto",
                    minWidth: 190,
                    opacity: loading ? 0.7 : 1,
                    cursor: loading ? "not-allowed" : "pointer",
                  }}
                >
                  {loading ? (
                    <>
                      <RefreshCw size={17} />
                      Scanning Image...
                    </>
                  ) : (
                    <>
                      <Zap size={17} />
                      Analyze Image
                    </>
                  )}
                </motion.button>
              </>
            )}

            {loading && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                style={loadingBox}
              >
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                >
                  <Sparkles size={25} color="var(--vx-accent)" />
                </motion.div>

                <div style={{ flex: 1 }}>
                  <p style={{ color: "var(--vx-text-soft)", fontWeight: 600 }}>
                    Processing your image...
                  </p>

                  <div style={progressTrack}>
                    <motion.div
                      initial={{ width: "0%" }}
                      animate={{ width: "100%" }}
                      transition={{ duration: 2.4 }}
                      style={progressFill}
                    />
                  </div>
                </div>
              </motion.div>
            )}

            {analyzed && (
              <motion.div
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                style={resultBox}
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{
                    delay: 0.2,
                    type: "spring",
                    stiffness: 180,
                  }}
                >
                  <CheckCircle size={35} color="var(--vx-success)" />
                </motion.div>

                <div>
                  <h3 style={{ color: "var(--vx-success)", margin: "0 0 8px" }}>
                    Demo Analysis Completed!
                  </h3>

                  <p style={smallText}>
                    File: {fileName}
                  </p>

                  <p style={descriptionStyle}>
                    Your image was uploaded and previewed successfully.
                    Real AI image recognition requires backend API integration.
                  </p>

                  <p style={{ color: "var(--vx-success)", fontSize: 12 }}>
                    <CheckCircle
                      size={14}
                      style={{ verticalAlign: "middle" }}
                    />{" "}
                    History saved successfully!
                  </p>
                </div>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* FEATURES */}

      <div style={featureGrid}>
        {[
          {
            icon: <Upload size={20} />,
            title: "Easy Upload",
            text: "Upload images with drag and drop.",
          },
          {
            icon: <Scan size={20} />,
            title: "Smart Preview",
            text: "View your selected image instantly.",
          },
          {
            icon: <Zap size={20} />,
            title: "Fast Processing",
            text: "Animated demo processing experience.",
          },
        ].map((feature, index) => (
          <motion.div
            key={feature.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 + index * 0.12 }}
            whileHover={{ y: -5, scale: 1.02 }}
            style={featureCard}
          >
            <div style={{ color: "var(--vx-accent)" }}>
              {feature.icon}
            </div>

            <h4>{feature.title}</h4>
            <p style={smallText}>{feature.text}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/* STYLES */

const pageStyle: CSSProperties = {
  minHeight: "100vh",
  padding: "35px",
  position: "relative",
  overflow: "hidden",
  background: "var(--vx-page-bg)",
  color: "var(--vx-text)",
  boxSizing: "border-box",
};

const glowOne: CSSProperties = {
  position: "absolute",
  width: 300,
  height: 300,
  top: 0,
  right: 0,
  borderRadius: "50%",
  background: "rgba(185,140,96,0.12)",
  filter: "blur(100px)",
  pointerEvents: "none",
};

const glowTwo: CSSProperties = {
  position: "absolute",
  width: 250,
  height: 250,
  bottom: 100,
  left: 0,
  borderRadius: "50%",
  background: "rgba(145,169,155,0.08)",
  filter: "blur(100px)",
  pointerEvents: "none",
};

const headerStyle: CSSProperties = {
  position: "relative",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  gap: 20,
  marginBottom: 35,
  flexWrap: "wrap",
};

const eyebrowStyle: CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: 8,
  color: "var(--vx-accent)",
  fontSize: 11,
  fontWeight: 800,
  letterSpacing: 2,
};

const titleStyle: CSSProperties = {
  fontSize: "clamp(27px,4vw,38px)",
  margin: "12px 0",
  fontWeight: 800,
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
};

const headerIcon: CSSProperties = {
  width: 75,
  height: 75,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  borderRadius: 22,
  border: "1px solid var(--vx-border-strong)",
  background: "var(--vx-surface-raised)",
  boxShadow: "0 0 35px rgba(185,140,96,0.2)",
};

const gridStyle: CSSProperties = {
  position: "relative",
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,320px),1fr))",
  gap: 22,
};

const cardStyle: CSSProperties = {
  minWidth: 0,
  padding: 24,
  borderRadius: 20,
  border: "1px solid rgba(185,140,96,0.25)",
  background: "var(--vx-surface-raised)",
  boxShadow: "0 12px 35px rgba(0,0,0,0.2)",
};

const cardHeading: CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: 13,
  marginBottom: 22,
};

const iconBox: CSSProperties = {
  width: 43,
  height: 43,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  borderRadius: 13,
  background: "rgba(185,140,96,0.13)",
  border: "1px solid rgba(185,140,96,0.25)",
};

const cardTitle: CSSProperties = {
  fontSize: 16,
  margin: 0,
  fontWeight: 700,
};

const smallText: CSSProperties = {
  color: "var(--vx-muted)",
  fontSize: 11,
  margin: "5px 0",
  lineHeight: 1.6,
};

const uploadBox: CSSProperties = {
  minHeight: 270,
  border: "2px dashed var(--vx-border-strong)",
  borderRadius: 17,
  padding: 25,
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  textAlign: "center",
  cursor: "pointer",
  transition: "background 0.3s",
};

const uploadIconCircle: CSSProperties = {
  width: 70,
  height: 70,
  borderRadius: "50%",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  background: "rgba(185,140,96,0.18)",
  boxShadow: "0 0 30px rgba(185,140,96,0.2)",
};

const formatBadge: CSSProperties = {
  marginTop: 14,
  padding: "7px 12px",
  borderRadius: 20,
  color: "var(--vx-secondary-soft)",
  background: "rgba(34,211,238,0.09)",
  fontSize: 10,
};

const previewBox: CSSProperties = {
  height: 310,
  borderRadius: 16,
  background: "var(--vx-surface)",
  border: "1px solid var(--vx-surface-hover)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  overflow: "hidden",
};

const previewContent: CSSProperties = {
  width: "100%",
  height: "100%",
  position: "relative",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  overflow: "hidden",
};

const imageStyle: CSSProperties = {
  maxWidth: "100%",
  maxHeight: "100%",
  objectFit: "contain",
};

const scanLine: CSSProperties = {
  position: "absolute",
  top: 0,
  left: 0,
  width: "100%",
  height: 3,
  background: "var(--vx-secondary)",
  boxShadow: "0 0 20px var(--vx-secondary)",
};

const emptyPreview: CSSProperties = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
};

const fileInfo: CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: 12,
  marginTop: 16,
  padding: 12,
  borderRadius: 12,
  background: "var(--vx-surface)",
  border: "1px solid var(--vx-surface-hover)",
};

const fileNameStyle: CSSProperties = {
  color: "var(--vx-text-soft)",
  fontSize: 12,
  overflowWrap: "anywhere",
  margin: 0,
};

const actionButtons: CSSProperties = {
  display: "flex",
  gap: 10,
  marginTop: 13,
};

const secondaryButton: CSSProperties = {
  flex: 1,
  padding: 11,
  borderRadius: 10,
  border: "1px solid var(--vx-border-strong)",
  background: "var(--vx-surface-raised)",
  color: "var(--vx-text)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  gap: 7,
  cursor: "pointer",
};

const deleteButton: CSSProperties = {
  ...secondaryButton,
  border: "1px solid var(--vx-danger)",
  background: "var(--vx-surface-hover)",
  color: "var(--vx-danger-soft)",
};

const primaryButton: CSSProperties = {
  width: "100%",
  marginTop: 18,
  padding: 14,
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
  boxShadow: "0 5px 25px rgba(185,140,96,0.22)",
};

const analysisCard: CSSProperties = {
  position: "relative",
  marginTop: 25,
  padding: 25,
  borderRadius: 20,
  border: "1px solid rgba(185,140,96,0.3)",
  background: "var(--vx-surface-raised)",
};

const statusBadge: CSSProperties = {
  padding: "7px 13px",
  borderRadius: 20,
  fontSize: 10,
  color: "var(--vx-secondary-soft)",
  background: "rgba(34,211,238,0.1)",
  border: "1px solid rgba(34,211,238,0.2)",
};

const loadingBox: CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: 15,
  marginTop: 22,
  padding: 17,
  borderRadius: 13,
  background: "var(--vx-page-bg)",
};

const progressTrack: CSSProperties = {
  height: 6,
  marginTop: 10,
  background: "var(--vx-surface-hover)",
  borderRadius: 10,
  overflow: "hidden",
};

const progressFill: CSSProperties = {
  height: "100%",
  borderRadius: 10,
  background: "var(--vx-brand-fill)",
};

const resultBox: CSSProperties = {
  display: "flex",
  alignItems: "flex-start",
  gap: 15,
  marginTop: 20,
  padding: 20,
  borderRadius: 14,
  background: "var(--vx-surface)",
  border: "1px solid rgba(145,169,155,0.25)",
};

const featureGrid: CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,200px),1fr))",
  gap: 16,
  marginTop: 25,
  position: "relative",
};

const featureCard: CSSProperties = {
  padding: 20,
  borderRadius: 16,
  background: "var(--vx-surface-raised)",
  border: "1px solid var(--vx-surface-hover)",
};

const errorStyle: CSSProperties = {
  position: "relative",
  display: "flex",
  alignItems: "center",
  gap: 10,
  padding: 14,
  marginBottom: 20,
  borderRadius: 12,
  color: "var(--vx-danger-soft)",
  background: "var(--vx-surface-hover)",
  border: "1px solid var(--vx-danger)",
};

const closeButton: CSSProperties = {
  marginLeft: "auto",
  border: "none",
  background: "transparent",
  color: "var(--vx-text)",
  cursor: "pointer",
};

export default ImageAnalyzer;
