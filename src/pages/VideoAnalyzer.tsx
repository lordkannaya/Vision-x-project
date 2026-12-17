
import { useEffect, useRef, useState } from "react";
import {
  Upload,
  Video,
  Trash2,
  RefreshCw,
  Sparkles,
  Play,
  CheckCircle,
  AlertCircle,
} from "lucide-react";

function VideoAnalyzer() {
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [fileName, setFileName] = useState("");
  const [loading, setLoading] = useState(false);
  const [analyzed, setAnalyzed] = useState(false);
  const [error, setError] = useState("");

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Release previous video URL when it changes or component unmounts
  useEffect(() => {
    return () => {
      if (videoUrl) {
        URL.revokeObjectURL(videoUrl);
      }
    };
  }, [videoUrl]);

  // Handle video upload
  const handleVideo = (file?: File) => {
    if (!file) return;

    setError("");
    setAnalyzed(false);
    setLoading(false);

    if (!file.type.startsWith("video/")) {
      setError("Please select a valid video file.");
      return;
    }

    const newVideoUrl = URL.createObjectURL(file);

    setVideoUrl(newVideoUrl);
    setFileName(file.name);
  };

  // Remove video
  const removeVideo = () => {
    setVideoUrl(null);
    setFileName("");
    setAnalyzed(false);
    setLoading(false);
    setError("");

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  // Demo video analysis
  const analyzeVideo = () => {
    if (!videoUrl) return;

    setLoading(true);
    setAnalyzed(false);

    window.setTimeout(() => {
      setLoading(false);
      setAnalyzed(true);
    }, 1500);
  };

  return (
    <div style={{
      minHeight: "100vh",
      padding: "30px",
      background: "#10051f",
      color: "white",
    }}>

      {/* PAGE HEADER */}
      <div style={{ marginBottom: "30px" }}>
        <p style={{
          color: "#a78bfa",
          fontSize: "11px",
          letterSpacing: "2px",
          fontWeight: "bold",
        }}>
          VISIONX INTELLIGENCE
        </p>

        <h1 style={{
          fontSize: "28px",
          margin: "8px 0",
        }}>
          AI Video Analyzer
        </h1>

        <p style={{
          color: "#a69ab9",
          fontSize: "13px",
        }}>
          Upload, preview and analyze your videos.
        </p>
      </div>

      {/* ERROR MESSAGE */}
      {error && (
        <div style={{
          padding: "13px",
          background: "#451b2b",
          border: "1px solid #ef4444",
          borderRadius: "10px",
          marginBottom: "20px",
          color: "#fecaca",
          display: "flex",
          alignItems: "center",
          gap: "10px",
        }}>
          <AlertCircle size={18} />
          {error}
        </div>
      )}

      {/* MAIN CONTENT */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))",
        gap: "22px",
      }}>

        {/* UPLOAD SECTION */}
        <div style={cardStyle}>
          <div style={headingStyle}>
            <Upload color="#a78bfa" size={22} />
            <h3>Upload Video</h3>
          </div>

          <div
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              handleVideo(e.dataTransfer.files[0]);
            }}
            onClick={() => fileInputRef.current?.click()}
            style={{
              border: "2px dashed #7545a0",
              borderRadius: "15px",
              padding: "45px 15px",
              textAlign: "center",
              cursor: "pointer",
              background: "#28163d",
            }}
          >
            <Video size={42} color="#a78bfa" />

            <h3 style={{ fontSize: "15px" }}>
              Drag & Drop your video
            </h3>

            <p style={{
              color: "#a69ab9",
              fontSize: "12px",
            }}>
              or click to browse files
            </p>

            <span style={{
              color: "#38bdf8",
              fontSize: "11px",
            }}>
              MP4, WEBM, MOV and other supported formats
            </span>

            <p style={{
              color: "#a69ab9",
              fontSize: "11px",
            }}>
              No frontend file-size limit
            </p>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="video/*"
            hidden
            onChange={(e) => {
              handleVideo(e.target.files?.[0]);
              e.target.value = "";
            }}
          />

          <button
            onClick={() => fileInputRef.current?.click()}
            style={primaryButton}
          >
            <Upload size={16} />
            Choose Video
          </button>
        </div>

        {/* VIDEO PREVIEW */}
        <div style={cardStyle}>
          <div style={headingStyle}>
            <Play color="#38bdf8" size={22} />
            <h3>Video Preview</h3>
          </div>

          <div style={{
            minHeight: "250px",
            borderRadius: "14px",
            background: "#28163d",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden",
          }}>
            {videoUrl ? (
              <video
                src={videoUrl}
                controls
                style={{
                  width: "100%",
                  maxHeight: "320px",
                  objectFit: "contain",
                }}
              />
            ) : (
              <div style={{
                textAlign: "center",
                color: "#a69ab9",
              }}>
                <Video size={45} />
                <p>No video selected</p>
              </div>
            )}
          </div>

          {videoUrl && (
            <>
              <p style={{
                color: "#c4b5fd",
                fontSize: "12px",
                marginTop: "15px",
                wordBreak: "break-all",
              }}>
                {fileName}
              </p>

              <div style={{
                display: "flex",
                gap: "10px",
              }}>
                <button
                  onClick={() => fileInputRef.current?.click()}
                  style={secondaryButton}
                >
                  <RefreshCw size={15} />
                  Change
                </button>

                <button
                  onClick={removeVideo}
                  style={secondaryButton}
                >
                  <Trash2 size={15} />
                  Remove
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      {/* ANALYSIS SECTION */}
      {videoUrl && (
        <div style={{
          marginTop: "22px",
          padding: "24px",
          borderRadius: "18px",
          background: "linear-gradient(120deg,#28163d,#172c43)",
          border: "1px solid #65408a",
        }}>
          <div style={headingStyle}>
            <Sparkles color="#a78bfa" size={25} />
            <h3>Video Analysis</h3>
          </div>

          <p style={{
            color: "#c4b5fd",
            fontSize: "13px",
          }}>
            Your video is ready for analysis.
          </p>

          <button
            onClick={analyzeVideo}
            disabled={loading}
            style={{
              ...primaryButton,
              width: "auto",
              opacity: loading ? 0.7 : 1,
              cursor: loading ? "not-allowed" : "pointer",
            }}
          >
            <Sparkles size={16} />
            {loading ? "Analyzing..." : "Analyze Video"}
          </button>

          {loading && (
            <p style={{
              color: "#a78bfa",
              marginTop: "15px",
            }}>
              Please wait... Processing your video.
            </p>
          )}

          {analyzed && (
            <div style={{
              marginTop: "18px",
              padding: "18px",
              borderRadius: "12px",
              background: "#10051f",
              color: "#d8c8e9",
              fontSize: "13px",
            }}>
              <h3 style={{
                color: "#34d399",
                display: "flex",
                alignItems: "center",
                gap: "8px",
              }}>
                <CheckCircle size={19} />
                Video Upload Successful!
              </h3>

              <p>
                <strong>File:</strong> {fileName}
              </p>

              <p>
                Your video was uploaded and previewed successfully.
                Real AI video analysis requires backend API integration.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

const cardStyle: React.CSSProperties = {
  background: "#1c1030",
  border: "1px solid #43275d",
  borderRadius: "18px",
  padding: "25px",
};

const headingStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: "12px",
  marginBottom: "20px",
};

const primaryButton: React.CSSProperties = {
  width: "100%",
  marginTop: "20px",
  padding: "13px",
  border: "none",
  borderRadius: "10px",
  color: "white",
  background: "linear-gradient(100deg,#7138d4,#22bce5)",
  fontWeight: "bold",
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "8px",
};

const secondaryButton: React.CSSProperties = {
  flex: 1,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "7px",
  padding: "10px",
  border: "1px solid #65408a",
  borderRadius: "9px",
  background: "#28163d",
  color: "white",
  cursor: "pointer",
  fontSize: "12px",
};

export default VideoAnalyzer;
