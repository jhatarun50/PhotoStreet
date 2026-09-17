import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../../../components/Navbar/Navbar";
import "./Deliverables.css";

function Deliverables() {
  const [previewFile, setPreviewFile] = useState(null);
  const [downloadFile, setDownloadFile] = useState(null);
  const [activeFilter, setActiveFilter] = useState("all");

  const deliverables = [
    {
      id: 1,
      type: "photo",
      category: "PRODUCT PHOTOGRAPHY",
      title: "Summer Collection — Final Images",
      count: 8,
      fileType: "JPG",
      label: "images",
    },
    {
      id: 2,
      type: "video",
      category: "CAMPAIGN VIDEO",
      title: "Summer Campaign — Final Video",
      count: 1,
      fileType: "MP4",
      label: "video",
    },
    {
      id: 3,
      type: "document",
      category: "PROJECT DOCUMENT",
      title: "Summer Collection — Project Report",
      count: 1,
      fileType: "PDF",
      label: "document",
    },
  ];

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
  ];

  const filteredDeliverables =
    activeFilter === "all"
      ? deliverables
      : deliverables.filter(
          (deliverable) =>
            deliverable.type === activeFilter
        );

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setPreviewFile(null);
        setDownloadFile(null);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const closePreview = () => {
    setPreviewFile(null);
  };

  const closeDownload = () => {
    setDownloadFile(null);
  };

  return (
    <>
      <Navbar />

      <main className="deliverables-page">
        <div className="deliverables-container">

          <div className="deliverables-header">

            <div>
              <h1>Deliverables</h1>

              <p className="deliverables-subtitle">
                Access and download your completed photos, videos,
                and creative files.
              </p>
            </div>

            <div className="deliverables-count">
              <span>TOTAL FILES</span>
              <strong>12</strong>
            </div>

          </div>

          <div className="deliverables-stats">

            <div className="deliverable-stat">
              <span>PHOTOS</span>
              <strong>8</strong>
              <p>Final images</p>
            </div>

            <div className="deliverable-stat">
              <span>VIDEOS</span>
              <strong>3</strong>
              <p>Video files</p>
            </div>

            <div className="deliverable-stat">
              <span>DOCUMENTS</span>
              <strong>1</strong>
              <p>Project document</p>
            </div>

          </div>

          <section className="deliverables-section">

            <div className="section-heading">
              <h2>Recent Deliverables</h2>
              <span>Summer Collection 2026</span>
            </div>

            <div className="deliverable-filters">

              {filters.map((filter) => (
                <button
                  key={filter.id}
                  className={
                    activeFilter === filter.id
                      ? "filter-btn active"
                      : "filter-btn"
                  }
                  onClick={() =>
                    setActiveFilter(filter.id)
                  }
                >
                  {filter.label}
                </button>
              ))}

            </div>

            <div className="deliverables-grid">

              {filteredDeliverables.map((deliverable) => (
                <div
                  className="deliverable-card"
                  key={deliverable.id}
                >

                  <div
                    className={`deliverable-preview ${
                      deliverable.type === "video"
                        ? "video-preview"
                        : deliverable.type === "document"
                          ? "document-preview"
                          : ""
                    }`}
                  >
                    <span>
                      {deliverable.type === "photo"
                        ? "PHOTO"
                        : deliverable.type === "video"
                          ? "VIDEO"
                          : "PDF"}
                    </span>
                  </div>

                  <div className="deliverable-info">

                    <p>{deliverable.category}</p>

                    <h3>{deliverable.title}</h3>

                    <span className="file-count">
                      {deliverable.count} {deliverable.label} •{" "}
                      {deliverable.fileType}
                    </span>

                    <div className="deliverable-actions">

                      <button
                        className="preview-btn"
                        onClick={() =>
                          setPreviewFile(deliverable.title)
                        }
                      >
                        Preview
                      </button>

                      <button
                        className="download-btn"
                        onClick={() =>
                          setDownloadFile(deliverable.title)
                        }
                      >
                        ↓ Download
                      </button>

                    </div>

                  </div>

                </div>
              ))}

            </div>

            {filteredDeliverables.length === 0 && (
              <div className="no-deliverables">
                <h3>No deliverables found</h3>
                <p>
                  There are no files in this category yet.
                </p>
              </div>
            )}

          </section>

          <Link
            to="/projects"
            className="back-projects"
          >
            ← Back to Projects
          </Link>

        </div>
      </main>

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
          >
            <span>FILE PREVIEW</span>

            <h2>{previewFile}</h2>

            <p>
              Preview is available. Real file preview will be
              connected later.
            </p>

            <button onClick={closePreview}>
              Close
            </button>
          </div>
        </div>
      )}

      {downloadFile && (
        <div
          className="preview-message"
          onClick={closeDownload}
        >
          <div
            className="preview-message-box"
            onClick={(event) =>
              event.stopPropagation()
            }
          >
            <span>DOWNLOAD</span>

            <h2>{downloadFile}</h2>

            <p>
              Download will be connected to the real file
              storage later.
            </p>

            <button onClick={closeDownload}>
              Close
            </button>
          </div>
        </div>
      )}

    </>
  );
}

export default Deliverables;