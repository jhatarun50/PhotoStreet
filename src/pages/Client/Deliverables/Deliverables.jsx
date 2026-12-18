import { useEffect, useMemo, useState } from "react"
import { Link } from "react-router-dom"
import Navbar from "../../../components/Navbar/Navbar"
import "./Deliverables.css"

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ||
  "http://localhost:5000/api"

function Deliverables() {
  // ======================================================
  // STATE
  // ======================================================

  const [deliverables, setDeliverables] = useState([])

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  const [activeFilter, setActiveFilter] =
    useState("all")

  const [previewFile, setPreviewFile] =
    useState(null)

  const [selectedFileIndex, setSelectedFileIndex] =
    useState(0)

  // ======================================================
  // FETCH CLIENT DELIVERABLES
  // ======================================================

  useEffect(() => {
    const fetchDeliverables = async () => {
      try {
        setLoading(true)
        setError("")

        const token =
          localStorage.getItem("clientToken")

        if (!token) {
          throw new Error(
            "Authentication token required. Please login again."
          )
        }

        const response = await fetch(
          `${API_BASE_URL}/client/deliverables`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
          }
        )

        const data = await response.json()

        console.log(
          "Client deliverables API response:",
          data
        )

        if (!response.ok || !data.success) {
          throw new Error(
            data.message ||
              "Unable to load deliverables"
          )
        }

        setDeliverables(
          Array.isArray(data.deliverables)
            ? data.deliverables
            : []
        )
      } catch (error) {
        console.error(
          "Deliverables fetch error:",
          error
        )

        setError(
          error.message ||
            "Unable to load deliverables."
        )
      } finally {
        setLoading(false)
      }
    }

    fetchDeliverables()
  }, [])

  // ======================================================
  // ESC KEY
  // ======================================================

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        closePreview()
      }
    }

    window.addEventListener(
      "keydown",
      handleEscape
    )

    return () => {
      window.removeEventListener(
        "keydown",
        handleEscape
      )
    }
  }, [])

  // ======================================================
  // TYPE HELPERS
  // ======================================================

  const getDeliverableType = (
    deliverable
  ) => {
    if (!deliverable) {
      return "document"
    }

    if (deliverable.type === "image") {
      return "photo"
    }

    if (deliverable.type === "video") {
      return "video"
    }

    return "document"
  }

  const getCategory = (deliverable) => {
    if (deliverable.type === "image") {
      return "PRODUCT PHOTOGRAPHY"
    }

    if (deliverable.type === "video") {
      return "CAMPAIGN VIDEO"
    }

    if (deliverable.type === "catalog") {
      return "CATALOG"
    }

    if (deliverable.type === "document") {
      return "PROJECT DOCUMENT"
    }

    return "DELIVERABLE"
  }

  // ======================================================
  // FILE HELPERS
  // ======================================================

  const getFileExtension = (file) => {
    if (!file) {
      return ""
    }

    const fileName =
      file.name || ""

    if (!fileName.includes(".")) {
      return ""
    }

    return (
      fileName
        .split(".")
        .pop()
        .toLowerCase()
    )
  }

  const getFileType = (file) => {
    if (!file) {
      return "FILE"
    }

    if (file.type) {
      const mimeType =
        file.type.toLowerCase()

      if (mimeType.includes("jpeg")) {
        return "JPG"
      }

      if (mimeType.includes("jpg")) {
        return "JPG"
      }

      if (mimeType.includes("png")) {
        return "PNG"
      }

      if (mimeType.includes("webp")) {
        return "WEBP"
      }

      if (mimeType.includes("gif")) {
        return "GIF"
      }

      if (mimeType.includes("mp4")) {
        return "MP4"
      }

      if (mimeType.includes("webm")) {
        return "WEBM"
      }

      if (mimeType.includes("quicktime")) {
        return "MOV"
      }

      if (mimeType.includes("pdf")) {
        return "PDF"
      }
    }

    const extension =
      getFileExtension(file)

    return extension
      ? extension.toUpperCase()
      : "FILE"
  }

  const getMimeType = (file) => {
    if (!file) {
      return ""
    }

    return (
      file.type ||
      ""
    ).toLowerCase()
  }

  // ======================================================
  // PREVIEW TYPE
  // ======================================================

  const getPreviewType = (file) => {
    if (!file) {
      return "unknown"
    }

    const mimeType =
      getMimeType(file)

    const extension =
      getFileExtension(file)

    // IMAGE
    if (
      mimeType.startsWith("image/") ||
      [
        "jpg",
        "jpeg",
        "png",
        "webp",
        "gif",
      ].includes(extension)
    ) {
      return "image"
    }

    // VIDEO
    if (
      mimeType.startsWith("video/") ||
      [
        "mp4",
        "webm",
        "mov",
        "m4v",
      ].includes(extension)
    ) {
      return "video"
    }

    // PDF
    if (
      mimeType === "application/pdf" ||
      extension === "pdf"
    ) {
      return "pdf"
    }

    return "unknown"
  }

  // ======================================================
  // FILTERS
  // ======================================================

  
  const filters = [
    {
      id: "all",
      label: "All",
    },
    {
      id: "photo",
      label: "Photos",
    },
    {
      id: "video",
      label: "Videos",
    },
    {
      id: "document",
      label: "Documents",
    },
  ]

  const filteredDeliverables =
    useMemo(() => {
      if (activeFilter === "all") {
        return deliverables
      }

      return deliverables.filter(
        (deliverable) =>
          getDeliverableType(
            deliverable
          ) === activeFilter
      )
    }, [
      activeFilter,
      deliverables,
    ])

  // ======================================================
  // STATISTICS
  // ======================================================

  const photoFiles =
    deliverables
      .filter(
        (item) =>
          item.type === "image"
      )
      .reduce(
        (total, item) =>
          total +
          (item.files?.length || 0),
        0
      )

  const videoFiles =
    deliverables
      .filter(
        (item) =>
          item.type === "video"
      )
      .reduce(
        (total, item) =>
          total +
          (item.files?.length || 0),
        0
      )

  const documentFiles =
    deliverables
      .filter(
        (item) =>
          item.type === "document" ||
          item.type === "catalog" ||
          item.type === "other"
      )
      .reduce(
        (total, item) =>
          total +
          (item.files?.length || 0),
        0
      )

  const totalFiles =
    deliverables.reduce(
      (total, item) =>
        total +
        (item.files?.length || 0),
      0
    )

  // ======================================================
  // STATUS LABEL
  // ======================================================

  const getStatusLabel = (status) => {
    if (!status) {
      return ""
    }

    return status
      .replace(/_/g, " ")
      .replace(/\b\w/g, (letter) =>
        letter.toUpperCase()
      )
  }

  // ======================================================
  // OPEN PREVIEW
  // ======================================================

  const handlePreview = (
    deliverable,
    fileIndex = 0
  ) => {
    if (
      !deliverable?.files ||
      deliverable.files.length === 0
    ) {
      return
    }

    setSelectedFileIndex(
      fileIndex
    )

    setPreviewFile({
      deliverable,
      files: deliverable.files,
    })
  }

  // ======================================================
  // CLOSE PREVIEW
  // ======================================================

  const closePreview = () => {
    setPreviewFile(null)
    setSelectedFileIndex(0)
  }

  // ======================================================
  // CURRENT PREVIEW FILE
  // ======================================================

  const currentPreviewFile =
    previewFile?.files?.[
      selectedFileIndex
    ] || null

  // ======================================================
  // DOWNLOAD FILE
  // ======================================================

  const handleDownload = (file) => {
    if (!file?.url) {
      return
    }

    const link =
      document.createElement("a")

    link.href = file.url
    link.target = "_blank"
    link.rel =
      "noopener noreferrer"

    /*
      download attribute works only when
      the storage server allows it through
      CORS / Content-Disposition.

      target="_blank" is kept as a fallback.
    */
    link.download =
      file.name || "deliverable"

    document.body.appendChild(link)

    link.click()

    document.body.removeChild(link)
  }

  // ======================================================
  // OPEN FILE
  // ======================================================

  const openFile = (file) => {
    if (!file?.url) {
      return
    }

    window.open(
      file.url,
      "_blank",
      "noopener,noreferrer"
    )
  }

  // ======================================================
  // RENDER PREVIEW CONTENT
  // ======================================================

  const renderPreviewContent = () => {
    if (!currentPreviewFile) {
      return (
        <div
          style={{
            padding: "35px 10px",
            color: "#777",
          }}
        >
          No file selected.
        </div>
      )
    }

    const previewType =
      getPreviewType(
        currentPreviewFile
      )

    // ==================================================
    // IMAGE
    // ==================================================

    if (previewType === "image") {
      return (
        <img loading="lazy" decoding="async"
          src={currentPreviewFile.url}
          alt={
            currentPreviewFile.name ||
            "Deliverable preview"
          }
          style={{
            display: "block",
            width: "100%",
            maxHeight: "65vh",
            objectFit: "contain",
            borderRadius: "12px",
            marginTop: "20px",
            background: "#0b0b0b",
          }}
        />
      )
    }

    // ==================================================
    // VIDEO
    // ==================================================

    if (previewType === "video") {
      return (
        <video
          controls
          playsInline
          src={currentPreviewFile.url}
          style={{
            display: "block",
            width: "100%",
            maxHeight: "65vh",
            borderRadius: "12px",
            marginTop: "20px",
            background: "#000",
          }}
        >
          Your browser does not support
          video playback.
        </video>
      )
    }

    // ==================================================
    // PDF
    // ==================================================

    if (previewType === "pdf") {
      return (
        <iframe
          src={currentPreviewFile.url}
          title={
            currentPreviewFile.name ||
            "PDF Preview"
          }
          style={{
            display: "block",
            width: "100%",
            height: "65vh",
            border: "none",
            borderRadius: "12px",
            marginTop: "20px",
            background: "#fff",
          }}
        />
      )
    }

    // ==================================================
    // UNKNOWN FILE
    // ==================================================

    return (
      <div
        style={{
          padding: "35px 10px",
          color: "#888",
        }}
      >
        <p
          style={{
            marginBottom: "18px",
          }}
        >
          This file type cannot be previewed
          directly.
        </p>

        <button
          type="button"
          onClick={() =>
            openFile(
              currentPreviewFile
            )
          }
          style={{
            minWidth: "130px",
            padding: "11px 18px",
            borderRadius: "10px",
            border:
              "1px solid #f5c400",
            background: "#f5c400",
            color: "#111",
            fontWeight: 700,
            cursor: "pointer",
          }}
        >
          Open File
        </button>
      </div>
    )
  }

  // ======================================================
  // RENDER
  // ======================================================

  return (
    <>
      <Navbar />

      <main className="deliverables-page">
        <div className="deliverables-container">

          {/* ==================================================
              HEADER
          ================================================== */}

          <div className="deliverables-header">

            <div>
              <h1>
                Deliverables
              </h1>

              <p className="deliverables-subtitle">
                Access and download your
                completed photos, videos,
                and creative files.
              </p>
            </div>

            <div className="deliverables-count">
              <span>
                TOTAL FILES
              </span>

              <strong>
                {loading
                  ? "—"
                  : totalFiles}
              </strong>
            </div>

          </div>

          {/* ==================================================
              STATS
          ================================================== */}

          <div className="deliverables-stats">

            <div className="deliverable-stat">
              <span>
                PHOTOS
              </span>

              <strong>
                {loading
                  ? "—"
                  : photoFiles}
              </strong>

              <p>
                Final images
              </p>
            </div>

            <div className="deliverable-stat">
              <span>
                VIDEOS
              </span>

              <strong>
                {loading
                  ? "—"
                  : videoFiles}
              </strong>

              <p>
                Video files
              </p>
            </div>

            <div className="deliverable-stat">
              <span>
                DOCUMENTS
              </span>

              <strong>
                {loading
                  ? "—"
                  : documentFiles}
              </strong>

              <p>
                Project documents
              </p>
            </div>

          </div>

          {/* ==================================================
              MAIN SECTION
          ================================================== */}

          <section className="deliverables-section">

            <div className="section-heading">

              <h2>
                Recent Deliverables
              </h2>

              <span>
                {deliverables.length > 0
                  ? deliverables[0]
                      ?.project?.name ||
                    "Your Projects"
                  : "Your Projects"}
              </span>

            </div>

            {/* ==================================================
                FILTERS
            ================================================== */}

            <div className="deliverable-filters">

              {filters.map(
                (filter) => (
                  <button
                    key={
                      filter.id
                    }
                    type="button"
                    className={
                      activeFilter ===
                      filter.id
                        ? "filter-btn active"
                        : "filter-btn"
                    }
                    onClick={() =>
                      setActiveFilter(
                        filter.id
                      )
                    }
                  >
                    {filter.label}
                  </button>
                )
              )}

            </div>

            {/* ==================================================
                LOADING
            ================================================== */}

            {loading && (
              <div className="no-deliverables">

                <h3>
                  Loading deliverables...
                </h3>

                <p>
                  Please wait while we
                  fetch your files.
                </p>

              </div>
            )}

            {/* ==================================================
                ERROR
            ================================================== */}

            {!loading &&
              error && (
                <div className="no-deliverables">

                  <h3>
                    Unable to load
                    deliverables
                  </h3>

                  <p>
                    {error}
                  </p>

                </div>
              )}

            {/* ==================================================
                GRID
            ================================================== */}

            {!loading &&
              !error &&
              filteredDeliverables.length >
                0 && (
                <div className="deliverables-grid">

                  {filteredDeliverables.map(
                    (deliverable) => {

                      const displayType =
                        getDeliverableType(
                          deliverable
                        )

                      const fileCount =
                        deliverable.files
                          ?.length || 0

                      const firstFile =
                        deliverable.files?.[0]

                      const fileType =
                        getFileType(
                          firstFile
                        )

                      return (
                        <div
                          className="deliverable-card"
                          key={
                            deliverable._id
                          }
                        >

                          {/* =================================
                              PREVIEW AREA
                          ================================= */}

                          <div
                            className={`deliverable-preview ${
                              displayType ===
                              "video"
                                ? "video-preview"
                                : displayType ===
                                  "document"
                                ? "document-preview"
                                : ""
                            }`}
                          >
                            <span>
                              {displayType ===
                              "photo"
                                ? "PHOTO"
                                : displayType ===
                                  "video"
                                ? "VIDEO"
                                : "DOCUMENT"}
                            </span>
                          </div>

                          {/* =================================
                              INFORMATION
                          ================================= */}

                          <div className="deliverable-info">

                            <p>
                              {getCategory(
                                deliverable
                              )}
                            </p>

                            <h3>
                              {
                                deliverable.title
                              }
                            </h3>

                            {deliverable.description && (
                              <p
                                style={{
                                  marginTop:
                                    "8px",
                                  marginBottom:
                                    "12px",
                                  lineHeight:
                                    1.5,
                                  letterSpacing:
                                    "normal",
                                  fontSize:
                                    "12px",
                                  color:
                                    "#777",
                                }}
                              >
                                {
                                  deliverable.description
                                }
                              </p>
                            )}

                            <span className="file-count">
                              {fileCount}{" "}
                              {fileCount ===
                              1
                                ? displayType ===
                                  "photo"
                                  ? "image"
                                  : displayType
                                : displayType ===
                                  "photo"
                                ? "images"
                                : `${displayType}s`}{" "}
                              •{" "}
                              {fileType}
                            </span>

                            {/* =================================
                                STATUS
                            ================================= */}

                            {deliverable.status && (
                              <div
                                style={{
                                  marginTop:
                                    "10px",
                                }}
                              >
                                <span
                                  className="file-count"
                                  style={{
                                    display:
                                      "inline-block",
                                    padding:
                                      "5px 9px",
                                    border:
                                      "1px solid rgba(245,196,0,0.25)",
                                    borderRadius:
                                      "7px",
                                    color:
                                      "#f5c400",
                                    textTransform:
                                      "capitalize",
                                    letterSpacing:
                                      "0.5px",
                                  }}
                                >
                                  {
                                    getStatusLabel(
                                      deliverable.status
                                    )
                                  }
                                </span>
                              </div>
                            )}

                            {/* =================================
                                ACTIONS
                            ================================= */}

                            <div className="deliverable-actions">

                              <button
                                type="button"
                                className="preview-btn"
                                onClick={() =>
                                  handlePreview(
                                    deliverable
                                  )
                                }
                                disabled={
                                  fileCount ===
                                  0
                                }
                              >
                                Preview
                              </button>

                              <button
                                type="button"
                                className="download-btn"
                                onClick={() =>
                                  handleDownload(
                                    firstFile
                                  )
                                }
                                disabled={
                                  fileCount ===
                                  0
                                }
                              >
                                ↓ Download
                              </button>

                            </div>

                          </div>

                        </div>
                      )
                    }
                  )}

                </div>
              )}

            {/* ==================================================
                EMPTY
            ================================================== */}

            {!loading &&
              !error &&
              filteredDeliverables.length ===
                0 && (
                <div className="no-deliverables">

                  <h3>
                    No deliverables found
                  </h3>

                  <p>
                    There are no files in
                    this category yet.
                  </p>

                </div>
              )}

          </section>

          {/* ==================================================
              BACK TO PROJECTS
          ================================================== */}

          <Link
            to="/projects"
            className="back-projects"
          >
            ← Back to Projects
          </Link>

        </div>
      </main>

      {/* ======================================================
          PREVIEW MODAL
      ====================================================== */}

      {previewFile && (
        <div
          className="preview-message"
          onClick={closePreview}
        >
          <div
            className="preview-message-box"
            onClick={(event) =>
              event.stopPropagation()
            }
            style={{
              maxWidth:
                currentPreviewFile &&
                getPreviewType(
                  currentPreviewFile
                ) !== "unknown"
                  ? "900px"
                  : "500px",
              maxHeight:
                "90vh",
              overflowY:
                "auto",
            }}
          >

            <span>
              FILE PREVIEW
            </span>

            <h2>
              {currentPreviewFile?.name ||
                "Deliverable File"}
            </h2>

            <p>
              {previewFile.deliverable
                ?.description ||
                "Deliverable file preview"}
            </p>

            {/* ==============================================
                FILE SELECTOR
            ============================================== */}

            {previewFile.files.length >
              1 && (
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "8px",
                  marginTop: "18px",
                  justifyContent:
                    "center",
                }}
              >
                {previewFile.files.map(
                  (file, index) => (
                    <button
                      key={
                        file._id ||
                        `${file.name}-${index}`
                      }
                      type="button"
                      onClick={() =>
                        setSelectedFileIndex(
                          index
                        )
                      }
                      style={{
                        padding:
                          "7px 10px",
                        borderRadius:
                          "8px",
                        border:
                          selectedFileIndex ===
                          index
                            ? "1px solid #f5c400"
                            : "1px solid #333",
                        background:
                          selectedFileIndex ===
                          index
                            ? "rgba(245,196,0,0.08)"
                            : "transparent",
                        color:
                          selectedFileIndex ===
                          index
                            ? "#f5c400"
                            : "#888",
                        cursor:
                          "pointer",
                        fontSize:
                          "11px",
                      }}
                    >
                      {index + 1}.{" "}
                      {file.name}
                    </button>
                  )
                )}
              </div>
            )}

            {/* ==============================================
                ACTUAL PREVIEW
            ============================================== */}

            {renderPreviewContent()}

            {/* ==============================================
                PREVIEW ACTIONS
            ============================================== */}

            <div
              style={{
                display: "flex",
                gap: "10px",
                justifyContent:
                  "center",
                flexWrap: "wrap",
                marginTop: "20px",
              }}
            >

              <button
                type="button"
                onClick={() =>
                  handleDownload(
                    currentPreviewFile
                  )
                }
              >
                ↓ Download
              </button>

              <button
                type="button"
                onClick={() =>
                  openFile(
                    currentPreviewFile
                  )
                }
              >
                Open File
              </button>

              <button
                type="button"
                onClick={closePreview}
              >
                Close
              </button>

            </div>

          </div>
        </div>
      )}
    </>
  )
}

export default Deliverables