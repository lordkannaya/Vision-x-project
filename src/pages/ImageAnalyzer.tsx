
import { useRef, useState, useEffect } from "react";
import {
  Upload,
  Image as ImageIcon,
  Sparkles,
  Trash2,
  RefreshCw,
  ScanSearch,
  CheckCircle,
  AlertCircle,
} from "lucide-react";

function ImageAnalyzer() {
  const [image, setImage] = useState<string | null>(null);
  const [fileName, setFileName] = useState("");
  const [analyzed, setAnalyzed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    return () => {
      if (image?.startsWith("blob:")) {
        URL.revokeObjectURL(image);
      }
    };
  }, [image]);

  const handleImage = (file?: File) => {
    if (!file) return;

    setError("");
    setAnalyzed(false);

    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image file.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Image size should be below 5 MB.");
      return;
    }

    const imageUrl = URL.createObjectURL(file);

    setImage(imageUrl);
    setFileName(file.name);
  };

  const removeImage = () => {
    setImage(null);
    setFileName("");
    setAnalyzed(false);
    setLoading(false);
    setError("");

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const analyzeImage = () => {
    if (!image) return;

    setLoading(true);
    setAnalyzed(false);

    // Demo analysis only. Real AI requires backend API.
    window.setTimeout(() => {
      setLoading(false);
      setAnalyzed(true);
    }, 1200);
  };

  return (
    <div style={{
      minHeight: "100vh",
      padding: "30px",
      background: "#10051f",
      color: "white",
    }}>
      <div style={{ marginBottom: "30px" }}>
        <p style={{
          color: "#a78bfa",
          fontSize: "11px",
          letterSpacing: "2px",
          fontWeight: "bold",
        }}>
          VISIONX INTELLIGENCE
        </p>

        <h1 style={{ fontSize: "28px", margin: "8px 0" }}>
          AI Image Analyzer
        </h1>

        <p style={{ color: "#a69ab9", fontSize: "13px" }}>
          Upload, preview and analyze your images.
        </p>
      </div>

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

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))",
        gap: "22px",
      }}>
        {/* UPLOAD SECTION */}
        <div style={cardStyle}>
          <div style={headingStyle}>
            <Upload color="#a78bfa" size={22} />
            <h3>Upload Image</h3>
          </div>

          <div
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              handleImage(e.dataTransfer.files[0]);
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
            <Upload size={38} color="#a78bfa" />

            <h3 style={{ fontSize: "15px" }}>
              Drag & Drop your image
            </h3>

            <p style={{ color: "#a69ab9", fontSize: "12px" }}>
              or click to browse files
            </p>

            <span style={{ color: "#38bdf8", fontSize: "11px" }}>
              JPG, PNG, WEBP • Maximum 5 MB
            </span>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            hidden
            onChange={(e) => {
              handleImage(e.target.files?.[0]);
              e.target.value = "";
            }}
          />

          <button
            onClick={() => fileInputRef.current?.click()}
            style={primaryButton}
          >
            <Upload size={16} /> Choose Image
          </button>
        </div>

        {/* PREVIEW SECTION */}
        <div style={cardStyle}>
          <div style={headingStyle}>
            <ImageIcon color="#38bdf8" size={22} />
            <h3>Image Preview</h3>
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
            {image ? (
              <img
                src={image}
                alt="Uploaded preview"
                style={{
                  width: "100%",
                  maxHeight: "320px",
                  objectFit: "contain",
                }}
              />
            ) : (
              <div style={{ textAlign: "center", color: "#a69ab9" }}>
                <ScanSearch size={45} />
                <p>No image selected</p>
              </div>
            )}
          </div>

          {image && (
            <>
              <p style={{
                color: "#c4b5fd",
                fontSize: "12px",
                marginTop: "15px",
                wordBreak: "break-all",
              }}>
                {fileName}
              </p>

              <div style={{ display: "flex", gap: "10px" }}>
                <button
                  onClick={() => fileInputRef.current?.click()}
                  style={secondaryButton}
                >
                  <RefreshCw size={15} /> Change
                </button>

                <button
                  onClick={removeImage}
                  style={secondaryButton}
                >
                  <Trash2 size={15} /> Remove
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      {/* ANALYSIS SECTION */}
      {image && (
        <div style={{
          marginTop: "22px",
          padding: "24px",
          borderRadius: "18px",
          background: "linear-gradient(120deg,#28163d,#172c43)",
          border: "1px solid #65408a",
        }}>
          <div style={headingStyle}>
            <Sparkles color="#a78bfa" size={25} />
            <h3>Image Analysis</h3>
          </div>

          <p style={{ color: "#c4b5fd", fontSize: "13px" }}>
            Your image is ready for analysis.
          </p>

          <button
            onClick={analyzeImage}
            disabled={loading}
            style={{
              ...primaryButton,
              width: "auto",
              opacity: loading ? 0.7 : 1,
              cursor: loading ? "not-allowed" : "pointer",
            }}
          >
            <Sparkles size={16} />
            {loading ? "Analyzing..." : "Analyze Image"}
          </button>

          {loading && (
            <p style={{ color: "#a78bfa", marginTop: "15px" }}>
              Please wait... Processing your image.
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
                Upload Successful!
              </h3>

              <p><strong>File:</strong> {fileName}</p>

              <p>
                Image uploaded and previewed successfully.
                Real AI image recognition is not connected yet.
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

export default ImageAnalyzer;
