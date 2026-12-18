import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../../../components/Navbar/Navbar";
import { clientApiFetch } from "../../../services/clientApi";
import "./Moodboard.css";

const API_BASE_URL = "http://localhost:5000/api";

const formatDate = (date) => {
  if (!date) return "Not available";

  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) {
    return date;
  }

  return parsed.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const getErrorMessage = (error) => {
  if (error instanceof Error) {
    return error.message;
  }

  return "Something went wrong. Please try again.";
};

function Moodboard() {
  const navigate = useNavigate();

  const fileInputRef = useRef(null);

  const [projects, setProjects] = useState([]);
  const [selectedProjectId, setSelectedProjectId] = useState("");

  const [moodboardId, setMoodboardId] = useState(null);

  const [vision, setVision] = useState("");
  const [notes, setNotes] = useState("");

  const [references, setReferences] = useState([]);
  const [products, setProducts] = useState([]);

  const [status, setStatus] = useState("draft");
  const [progress, setProgress] = useState(0);
  const [submittedAt, setSubmittedAt] = useState(null);

  const [creativeDirection, setCreativeDirection] = useState(null);
  const [aiMetadata, setAiMetadata] = useState(null);
  const [generatedImages, setGeneratedImages] = useState([]);
  const [generatingDirection, setGeneratingDirection] = useState(false);
  const [generatingImage, setGeneratingImage] = useState(false);

  const [loadingProjects, setLoadingProjects] = useState(true);
  const [loadingMoodboard, setLoadingMoodboard] = useState(false);

  const [savingDraft, setSavingDraft] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [uploadingReference, setUploadingReference] =
    useState(false);

  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const [showProductForm, setShowProductForm] =
    useState(false);

  const [editingProductId, setEditingProductId] =
    useState(null);

  const [productForm, setProductForm] = useState({
    productId: "",
    quantity: 1,
    requirements: "",
  });

  const selectedProject = projects.find(
    (project) =>
      String(project.id || project._id) ===
      String(selectedProjectId)
  );

  /*
   * Backend locks normal client editing for:
   * submitted
   * in_review
   * approved
   *
   * changes_requested remains editable.
   */
  const isLocked = [
    "submitted",
    "in_review",
    "approved",
  ].includes(status);

  /*
   * ---------------------------------------------------------
   * AUTHENTICATED FILE REQUEST
   * ---------------------------------------------------------
   *
   * clientApiFetch expects JSON.
   * Reference upload/download needs special handling because
   * upload is multipart/form-data and download is binary.
   */
  const authenticatedFetch = async (
    endpoint,
    options = {}
  ) => {
    const token = localStorage.getItem("clientToken");

    const response = await fetch(
      `${API_BASE_URL}${endpoint}`,
      {
        ...options,
        headers: {
          ...(token
            ? {
                Authorization: `Bearer ${token}`,
              }
            : {}),
          ...(options.headers || {}),
        },
      }
    );

    return response;
  };

  /*
   * ---------------------------------------------------------
   * LOAD PROJECTS
   * ---------------------------------------------------------
   */
  const loadProjects = async () => {
    try {
      setLoadingProjects(true);
      setError("");

      const response = await clientApiFetch(
        "/client/projects"
      );

      const projectList =
        response?.projects ||
        response?.data?.projects ||
        response?.data ||
        [];

      const normalizedProjects = Array.isArray(projectList)
        ? projectList
        : [];

      setProjects(normalizedProjects);

      if (normalizedProjects.length === 0) {
        setSelectedProjectId("");
        return;
      }

      /*
       * If URL/state already has no project,
       * use first real backend project.
       */
      setSelectedProjectId(
        String(
          normalizedProjects[0].id ||
            normalizedProjects[0]._id
        )
      );
    } catch (error) {
      console.error(
        "Failed to load client projects:",
        error
      );

      setError(getErrorMessage(error));
    } finally {
      setLoadingProjects(false);
    }
  };

  /*
   * ---------------------------------------------------------
   * LOAD MOODBOARD FOR PROJECT
   * ---------------------------------------------------------
   */
  const loadMoodboard = async (projectId) => {
    if (!projectId) return;

    try {
      setLoadingMoodboard(true);
      setError("");
      setSuccessMessage("");

      const response = await clientApiFetch(
        `/client/moodboards/project/${projectId}`
      );

      /*
       * Backend currently returns:
       *
       * {
       *   success: true,
       *   data: moodboard | null
       * }
       */
      let moodboard = response?.data || null;

      /*
       * If no moodboard exists, create the draft.
       */
      if (!moodboard) {
        const createResponse =
          await clientApiFetch(
            "/client/moodboards",
            {
              method: "POST",
              body: JSON.stringify({
                projectId,
              }),
            }
          );

        moodboard = createResponse?.data || null;
      }

      if (!moodboard) {
        throw new Error(
          "Moodboard could not be loaded."
        );
      }

      setMoodboardId(
        moodboard._id || moodboard.id
      );

      setVision(moodboard.vision || "");

      setNotes(moodboard.notes || "");

      setReferences(
        Array.isArray(moodboard.references)
          ? moodboard.references
          : []
      );

      setProducts(
        Array.isArray(moodboard.products)
          ? moodboard.products
          : []
      );

      setStatus(
        moodboard.status || "draft"
      );

      setProgress(
        Number(moodboard.progress || 0)
      );

      setSubmittedAt(
        moodboard.submittedAt || null
      );

      setCreativeDirection(
        moodboard.creativeDirection || null
      );

      setAiMetadata(moodboard.aiMetadata || null);

      setGeneratedImages(
        Array.isArray(moodboard.generatedImages)
          ? moodboard.generatedImages
          : []
      );
    } catch (error) {
      console.error(
        "Failed to load moodboard:",
        error
      );

      setError(getErrorMessage(error));

      setMoodboardId(null);
      setVision("");
      setNotes("");
      setReferences([]);
      setProducts([]);
      setStatus("draft");
      setProgress(0);
      setSubmittedAt(null);
      setCreativeDirection(null);
      setAiMetadata(null);
      setGeneratedImages([]);
    } finally {
      setLoadingMoodboard(false);
    }
  };

  /*
   * ---------------------------------------------------------
   * INITIAL LOAD
   * ---------------------------------------------------------
   */
  useEffect(() => {
    loadProjects();
  }, []);

  /*
   * ---------------------------------------------------------
   * LOAD MOODBOARD WHEN PROJECT CHANGES
   * ---------------------------------------------------------
   */
  useEffect(() => {
    if (!selectedProjectId) return;

    loadMoodboard(selectedProjectId);
  }, [selectedProjectId]);

  /*
   * ---------------------------------------------------------
   * CLEAR MESSAGES
   * ---------------------------------------------------------
   */
  const clearMessages = () => {
    setError("");
    setSuccessMessage("");
  };

  /*
   * ---------------------------------------------------------
   * GENERATE AI CREATIVE DIRECTION
   * ---------------------------------------------------------
   */
  const handleGenerateCreativeDirection = async () => {
    if (!moodboardId || generatingDirection) return;

    clearMessages();

    try {
      setGeneratingDirection(true);

      const response = await clientApiFetch(
        `/client/moodboards/${moodboardId}/ai/creative-direction`,
        { method: "POST" }
      );

      const data = response?.data || {};

      if (!data.creativeDirection) {
        throw new Error("Creative Direction was not returned by the server.");
      }

      setCreativeDirection(data.creativeDirection);
      setAiMetadata(data.aiMetadata || null);
      setSuccessMessage("AI Creative Direction generated and saved successfully.");
    } catch (error) {
      console.error("Creative Direction generation failed:", error);
      setError(getErrorMessage(error));
    } finally {
      setGeneratingDirection(false);
    }
  };

  /*
   * ---------------------------------------------------------
   * GENERATE AI IMAGE
   * ---------------------------------------------------------
   */
  const handleGenerateImage = async () => {
    if (!moodboardId || generatingImage) return;

    clearMessages();

    try {
      setGeneratingImage(true);

      const response = await clientApiFetch(
        `/client/moodboards/${moodboardId}/ai/generate-image`,
        { method: "POST" }
      );

      const data = response?.data || {};
      const generatedImage = data.generatedImage;

      if (!generatedImage) {
        throw new Error("Image generation returned no metadata.");
      }

      setGeneratedImages((current) => [
        ...current,
        generatedImage,
      ]);

      // Re-fetch persisted metadata to keep the UI aligned with MongoDB.
      await refreshMoodboard();

      if (data.storage?.uploaded) {
        setSuccessMessage("AI image generated and uploaded successfully.");
      } else {
        setSuccessMessage(
          "Image generation completed, but no R2 storage is configured. The image may not be viewable after this request."
        );
      }
    } catch (error) {
      console.error("AI image generation failed:", error);
      setError(getErrorMessage(error));
    } finally {
      setGeneratingImage(false);
    }
  };

  /*
   * ---------------------------------------------------------
   * REFERENCE PREVIEW
   * ---------------------------------------------------------
   *
   * MongoDB only stores metadata/storage key.
   * The actual image comes from:
   *
   * GET /api/client/moodboards/:id/references/:referenceId
   */
  const getReferencePreviewUrl = async (
    referenceId
  ) => {
    try {
      const response =
        await authenticatedFetch(
          `/client/moodboards/${moodboardId}/references/${referenceId}`
        );

      if (!response.ok) {
        throw new Error(
          "Reference image could not be loaded."
        );
      }

      const blob = await response.blob();

      return URL.createObjectURL(blob);
    } catch (error) {
      console.error(
        "Reference preview error:",
        error
      );

      return null;
    }
  };

  /*
   * Load previews whenever backend references change.
   */
  useEffect(() => {
    let cancelled = false;

    const loadPreviews = async () => {
      if (!moodboardId || references.length === 0) {
        return;
      }

      const updatedReferences =
        await Promise.all(
          references.map(async (reference) => {
            /*
             * Already loaded preview.
             */
            if (reference.previewUrl) {
              return reference;
            }

            const referenceId =
              reference._id || reference.id;

            if (!referenceId) {
              return reference;
            }

            const previewUrl =
              await getReferencePreviewUrl(
                referenceId
              );

            return {
              ...reference,
              previewUrl,
            };
          })
        );

      if (!cancelled) {
        setReferences(updatedReferences);
      }
    };

    loadPreviews();

    return () => {
      cancelled = true;
    };
  }, [moodboardId, references.length]);

  /*
   * ---------------------------------------------------------
   * PROJECT CHANGE
   * ---------------------------------------------------------
   */
  const handleProjectChange = (event) => {
    clearMessages();

    setSelectedProjectId(
      event.target.value
    );
  };

  /*
   * ---------------------------------------------------------
   * VISION CHANGE
   * ---------------------------------------------------------
   */
  const handleVisionChange = (event) => {
    if (isLocked) return;

    clearMessages();

    setVision(event.target.value);
  };

  /*
   * ---------------------------------------------------------
   * NOTES CHANGE
   * ---------------------------------------------------------
   */
  const handleNotesChange = (event) => {
    if (isLocked) return;

    clearMessages();

    setNotes(event.target.value);
  };

  /*
   * ---------------------------------------------------------
   * UPLOAD REFERENCE
   * ---------------------------------------------------------
   */
  const handleReferenceUpload = async (
    event
  ) => {
    if (isLocked || !moodboardId) {
      event.target.value = "";
      return;
    }

    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    clearMessages();

    /*
     * Frontend validation.
     * Backend also validates independently.
     */
    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
    ];

    if (!allowedTypes.includes(file.type)) {
      setError(
        "Only JPG, PNG and WebP images are allowed."
      );

      event.target.value = "";
      return;
    }

    if (file.size > 20 * 1024 * 1024) {
      setError(
        "Reference image must be smaller than 20 MB."
      );

      event.target.value = "";
      return;
    }

    try {
      setUploadingReference(true);

      const formData = new FormData();

      formData.append("file", file);

      const response =
        await authenticatedFetch(
          `/client/moodboards/${moodboardId}/references`,
          {
            method: "POST",
            body: formData,
          }
        );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data?.message ||
            "Reference upload failed."
        );
      }

      const uploadedReference =
        data?.data;

      if (!uploadedReference) {
        throw new Error(
          "Reference upload returned no data."
        );
      }

      /*
       * Fetch the actual image through the
       * authenticated reference endpoint.
       */
      const previewUrl =
        await getReferencePreviewUrl(
          uploadedReference._id ||
            uploadedReference.id
        );

      setReferences((current) => [
        ...current,
        {
          ...uploadedReference,
          previewUrl,
        },
      ]);

      /*
       * Backend is source of truth for progress.
       */
      await refreshMoodboard();

      setSuccessMessage(
        "Reference uploaded successfully."
      );
    } catch (error) {
      console.error(
        "Reference upload failed:",
        error
      );

      setError(
        getErrorMessage(error)
      );
    } finally {
      setUploadingReference(false);

      event.target.value = "";
    }
  };

  /*
   * ---------------------------------------------------------
   * DELETE REFERENCE
   * ---------------------------------------------------------
   */
  const handleRemoveReference = async (
    referenceId
  ) => {
    if (isLocked || !moodboardId) {
      return;
    }

    clearMessages();

    try {
      const response =
        await clientApiFetch(
          `/client/moodboards/${moodboardId}/references/${referenceId}`,
          {
            method: "DELETE",
          }
        );

      /*
       * Release browser object URL.
       */
      const existingReference =
        references.find(
          (reference) =>
            String(
              reference._id ||
                reference.id
            ) === String(referenceId)
        );

      if (
        existingReference?.previewUrl
      ) {
        URL.revokeObjectURL(
          existingReference.previewUrl
        );
      }

      setReferences((current) =>
        current.filter(
          (reference) =>
            String(
              reference._id ||
                reference.id
            ) !== String(referenceId)
        )
      );

      if (response?.data?.progress !== undefined) {
        setProgress(
          Number(response.data.progress)
        );
      }

      setSuccessMessage(
        "Reference removed successfully."
      );
    } catch (error) {
      console.error(
        "Reference deletion failed:",
        error
      );

      setError(
        getErrorMessage(error)
      );
    }
  };

  /*
   * ---------------------------------------------------------
   * REFRESH MOODBOARD FROM BACKEND
   * ---------------------------------------------------------
   */
  const refreshMoodboard = async () => {
    if (!selectedProjectId) return;

    const response =
      await clientApiFetch(
        `/client/moodboards/project/${selectedProjectId}`
      );

    const moodboard =
      response?.data;

    if (!moodboard) return;

    setMoodboardId(
      moodboard._id ||
        moodboard.id
    );

    setVision(
      moodboard.vision || ""
    );

    setNotes(
      moodboard.notes || ""
    );

    setReferences(
      Array.isArray(
        moodboard.references
      )
        ? moodboard.references
        : []
    );

    setProducts(
      Array.isArray(
        moodboard.products
      )
        ? moodboard.products
        : []
    );

    setStatus(
      moodboard.status ||
        "draft"
    );

    setProgress(
      Number(
        moodboard.progress || 0
      )
    );

    setSubmittedAt(
      moodboard.submittedAt ||
        null
    );

    setCreativeDirection(
      moodboard.creativeDirection ||
        null
    );

    setAiMetadata(moodboard.aiMetadata || null);

    setGeneratedImages(
      Array.isArray(moodboard.generatedImages)
        ? moodboard.generatedImages
        : []
    );
  };

  /*
   * ---------------------------------------------------------
   * SAVE DRAFT
   * ---------------------------------------------------------
   *
   * References/products are already persisted immediately
   * through their own endpoints.
   *
   * Save Draft therefore persists:
   * vision
   * notes
   *
   * Backend calculates progress.
   */
  const handleSaveDraft = async () => {
    if (
      isLocked ||
      !moodboardId
    ) {
      return;
    }

    clearMessages();

    try {
      setSavingDraft(true);

      const response =
        await clientApiFetch(
          `/client/moodboards/${moodboardId}/save-draft`,
          {
            method: "POST",
            body: JSON.stringify({
              vision,
              notes,
            }),
          }
        );

      const moodboard =
        response?.data;

      if (moodboard) {
        setStatus(
          moodboard.status ||
            "draft"
        );

        setProgress(
          Number(
            moodboard.progress || 0
          )
        );

        setSubmittedAt(
          moodboard.submittedAt ||
            null
        );
      }

      setSuccessMessage(
        "Moodboard draft saved successfully."
      );
    } catch (error) {
      console.error(
        "Save draft failed:",
        error
      );

      setError(
        getErrorMessage(error)
      );
    } finally {
      setSavingDraft(false);
    }
  };

  /*
   * ---------------------------------------------------------
   * SUBMIT CREATIVE DIRECTION
   * ---------------------------------------------------------
   *
   * Backend is the final authority.
   * Frontend only performs basic UX validation.
   */
  const handleSubmit = async () => {
    if (
      isLocked ||
      !moodboardId
    ) {
      return;
    }

    clearMessages();

    if (!vision.trim()) {
      setError(
        "Please add your creative vision before submitting."
      );

      return;
    }

    if (references.length === 0) {
      setError(
        "Please add at least one reference before submitting."
      );

      return;
    }

    if (products.length === 0) {
      setError(
        "Please add at least one product before submitting."
      );

      return;
    }

    try {
      setSubmitting(true);

      const response =
        await clientApiFetch(
          `/client/moodboards/${moodboardId}/submit`,
          {
            method: "POST",
          }
        );

      const moodboard =
        response?.data;

      if (moodboard) {
        setStatus(
          moodboard.status ||
            "submitted"
        );

        setProgress(
          Number(
            moodboard.progress || 0
          )
        );

        setSubmittedAt(
          moodboard.submittedAt ||
            null
        );
      } else {
        setStatus("submitted");
      }

      setSuccessMessage(
        "Creative direction submitted successfully."
      );
    } catch (error) {
      console.error(
        "Moodboard submission failed:",
        error
      );

      setError(
        getErrorMessage(error)
      );
    } finally {
      setSubmitting(false);
    }
  };

  /*
   * ---------------------------------------------------------
   * PRODUCT FORM
   * ---------------------------------------------------------
   *
   * IMPORTANT:
   * Backend Moodboard Product requires an existing
   * Product document ID.
   *
   * We do NOT create fake products from the Moodboard.
   */
  const openProductForm = () => {
    if (isLocked) return;

    clearMessages();

    setEditingProductId(null);

    setProductForm({
      productId: "",
      quantity: 1,
      requirements: "",
    });

    setShowProductForm(true);
  };

  const closeProductForm = () => {
    setShowProductForm(false);

    setEditingProductId(null);

    setProductForm({
      productId: "",
      quantity: 1,
      requirements: "",
    });
  };

  const handleProductInputChange = (
    event
  ) => {
    const {
      name,
      value,
    } = event.target;

    setProductForm((current) => ({
      ...current,
      [name]:
        name === "quantity"
          ? Number(value)
          : value,
    }));
  };

  /*
   * ---------------------------------------------------------
   * ADD PRODUCT
   * ---------------------------------------------------------
   */
  const handleSaveProduct = async () => {
    if (
      isLocked ||
      !moodboardId
    ) {
      return;
    }

    clearMessages();

    if (
      !productForm.productId.trim()
    ) {
      setError(
        "Please enter the existing Product ID."
      );

      return;
    }

    if (
      !productForm.quantity ||
      productForm.quantity < 1
    ) {
      setError(
        "Quantity must be at least 1."
      );

      return;
    }

    try {
      if (editingProductId) {
        /*
         * Update existing Moodboard product.
         */
        const response =
          await clientApiFetch(
            `/client/moodboards/${moodboardId}/products/${editingProductId}`,
            {
              method: "PATCH",
              body: JSON.stringify({
                quantity:
                  productForm.quantity,
                requirements:
                  productForm.requirements,
              }),
            }
          );

        const updatedMoodboard =
          response?.data;

        if (updatedMoodboard) {
          setProducts(
            updatedMoodboard.products ||
              []
          );

          setProgress(
            Number(
              updatedMoodboard.progress ||
                progress
            )
          );
        }

        setSuccessMessage(
          "Product requirements updated."
        );
      } else {
        /*
         * Add existing Product entity.
         */
        const response =
          await clientApiFetch(
            `/client/moodboards/${moodboardId}/products`,
            {
              method: "POST",
              body: JSON.stringify({
                productId:
                  productForm.productId.trim(),
                quantity:
                  productForm.quantity,
                requirements:
                  productForm.requirements,
              }),
            }
          );

        const updatedMoodboard =
          response?.data;

        if (updatedMoodboard) {
          setProducts(
            updatedMoodboard.products ||
              []
          );

          setProgress(
            Number(
              updatedMoodboard.progress ||
                progress
            )
          );
        }

        setSuccessMessage(
          "Product added to moodboard."
        );
      }

      closeProductForm();
    } catch (error) {
      console.error(
        "Product operation failed:",
        error
      );

      setError(
        getErrorMessage(error)
      );
    }
  };

  /*
   * ---------------------------------------------------------
   * EDIT PRODUCT
   * ---------------------------------------------------------
   */
  const handleEditProduct = (
    product
  ) => {
    if (isLocked) return;

    clearMessages();

    setEditingProductId(
      product._id ||
        product.id
    );

    setProductForm({
      productId:
        product.productId || "",
      quantity:
        product.quantity || 1,
      requirements:
        product.requirements || "",
    });

    setShowProductForm(true);
  };

  /*
   * ---------------------------------------------------------
   * DELETE PRODUCT
   * ---------------------------------------------------------
   */
  const handleRemoveProduct = async (
    productId
  ) => {
    if (
      isLocked ||
      !moodboardId
    ) {
      return;
    }

    clearMessages();

    try {
      const response =
        await clientApiFetch(
          `/client/moodboards/${moodboardId}/products/${productId}`,
          {
            method: "DELETE",
          }
        );

      const updatedMoodboard =
        response?.data;

      if (updatedMoodboard) {
        setProducts(
          updatedMoodboard.products ||
            []
        );

        setProgress(
          Number(
            updatedMoodboard.progress ||
              progress
          )
        );
      } else {
        setProducts((current) =>
          current.filter(
            (product) =>
              String(
                product._id ||
                  product.id
              ) !==
              String(productId)
          )
        );
      }

      setSuccessMessage(
        "Product removed from moodboard."
      );
    } catch (error) {
      console.error(
        "Product deletion failed:",
        error
      );

      setError(
        getErrorMessage(error)
      );
    }
  };

  /*
   * ---------------------------------------------------------
   * CLEANUP IMAGE OBJECT URLS
   * ---------------------------------------------------------
   */
  useEffect(() => {
    return () => {
      references.forEach(
        (reference) => {
          if (
            reference.previewUrl
          ) {
            URL.revokeObjectURL(
              reference.previewUrl
            );
          }
        }
      );
    };
  }, []);

  /*
   * ---------------------------------------------------------
   * LOADING SCREEN
   * ---------------------------------------------------------
   */
  if (
    loadingProjects ||
    loadingMoodboard
  ) {
    return (
      <>
        <Navbar />

        <main className="moodboard-page">
          <div
            className="moodboard-container"
            style={{
              paddingTop: "120px",
              textAlign: "center",
            }}
          >
            <h2>
              Loading Moodboard...
            </h2>
          </div>
        </main>
      </>
    );
  }

  /*
   * ---------------------------------------------------------
   * NO PROJECT
   * ---------------------------------------------------------
   */
  if (
    !loadingProjects &&
    projects.length === 0
  ) {
    return (
      <>
        <Navbar />

        <main className="moodboard-page">
          <div className="moodboard-container">
            <div className="submission-success">
              <h1>
                No projects available
              </h1>

              <p>
                There are currently no
                projects available for
                your account.
              </p>

              <button
                className="success-back-btn"
                onClick={() =>
                  navigate("/projects")
                }
              >
                Back to Projects
              </button>
            </div>
          </div>
        </main>
      </>
    );
  }

  /*
   * ---------------------------------------------------------
   * SUBMITTED VIEW
   * ---------------------------------------------------------
   */
  if (
    status === "submitted" &&
    submittedAt
  ) {
    return (
      <>
        <Navbar />

        <main className="moodboard-page">
          <div className="moodboard-container">
            <div className="submission-success">
              <div className="success-icon">
                ✓
              </div>

              <span>
                CREATIVE SUBMISSION
              </span>

              <h1>
                Creative direction submitted.
              </h1>

              <p>
                Your selected requirements
                have been sent to the
                PhotoStreets creative team
                for review.
              </p>

              <div className="submission-status">
                <div>
                  <span>
                    PROJECT
                  </span>

                  <strong>
                    {selectedProject?.name ||
                      "Current Project"}
                  </strong>
                </div>

                <div>
                  <span>
                    STATUS
                  </span>

                  <strong>
                    Under Review
                  </strong>
                </div>

                <div>
                  <span>
                    SUBMITTED
                  </span>

                  <strong>
                    {formatDate(
                      submittedAt
                    )}
                  </strong>
                </div>
              </div>

              <button
                className="success-back-btn"
                onClick={() =>
                  navigate("/projects")
                }
              >
                Back to Projects
              </button>
            </div>
          </div>
        </main>
      </>
    );
  }

  /*
   * ---------------------------------------------------------
   * MAIN PAGE
   * ---------------------------------------------------------
   */
  return (
    <>
      <Navbar />

      <main className="moodboard-page">
        <div className="moodboard-container">

          {/* HEADER */}
          <div className="moodboard-header">
            <div>
              <span className="moodboard-label">
                AI CREATIVE WORKSPACE
              </span>

              <h1>
                Moodboard
              </h1>

              <p>
                Describe your vision and
                build your creative direction.
              </p>
            </div>

            <div className="moodboard-status">
              <span>
                {status.replace(
                  "_",
                  " "
                ).toUpperCase()}
              </span>

              <strong>
                {progress}%
              </strong>
            </div>
          </div>

          {/* ERROR */}
          {error && (
            <div
              style={{
                marginBottom: "20px",
                padding: "14px 18px",
                borderRadius: "10px",
                background:
                  "rgba(255, 70, 70, 0.08)",
                border:
                  "1px solid rgba(255, 70, 70, 0.2)",
                color: "#ff8d8d",
              }}
            >
              {error}
            </div>
          )}

          {/* SUCCESS */}
          {successMessage && (
            <div
              style={{
                marginBottom: "20px",
                padding: "14px 18px",
                borderRadius: "10px",
                background:
                  "rgba(245, 196, 0, 0.08)",
                border:
                  "1px solid rgba(245, 196, 0, 0.2)",
                color: "#f5c400",
              }}
            >
              {successMessage}
            </div>
          )}

          {/* PROJECT */}
          <section className="moodboard-project">
            <div className="project-selector">
              <span>
                SELECT PROJECT
              </span>

              <select
                value={selectedProjectId}
                onChange={
                  handleProjectChange
                }
                disabled={loadingMoodboard}
              >
                {projects.map(
                  (project) => (
                    <option
                      key={
                        project.id ||
                        project._id
                      }
                      value={
                        project.id ||
                        project._id
                      }
                    >
                      {project.name}
                    </option>
                  )
                )}
              </select>
            </div>

            <div className="selected-project-name">
              <span>
                PROJECT
              </span>

              <h2>
                {selectedProject?.name ||
                  "Loading project..."}
              </h2>
            </div>

            <div className="project-meta">
              <div>
                <span>
                  START DATE
                </span>

                <strong>
                  {formatDate(
                    selectedProject?.startDate
                  )}
                </strong>
              </div>

              <div>
                <span>
                  STATUS
                </span>

                <strong>
                  {selectedProject?.status
                    ?.replace(
                      "_",
                      " "
                    )
                    .toUpperCase() ||
                    "N/A"}
                </strong>
              </div>

              <div>
                <span>
                  DELIVERY
                </span>

                <strong>
                  {formatDate(
                    selectedProject?.expectedDeliveryDate
                  )}
                </strong>
              </div>
            </div>
          </section>

          {/* PROGRESS */}
          <section className="moodboard-progress">
            <div className="progress-header">
              <div>
                <span>
                  MOODBOARD PROGRESS
                </span>

                <strong>
                  {progress}%
                </strong>
              </div>

              <p>
                Complete the sections
                before submitting.
              </p>
            </div>

            <div className="progress-track">
              <div
                className="progress-fill"
                style={{
                  width: `${progress}%`,
                }}
              />
            </div>

            <div className="progress-items">
              <span
                className={
                  vision.trim()
                    ? "completed"
                    : ""
                }
              >
                {vision.trim()
                  ? "✓"
                  : "○"}{" "}
                Vision
              </span>

              <span
                className={
                  references.length > 0
                    ? "completed"
                    : ""
                }
              >
                {references.length > 0
                  ? "✓"
                  : "○"}{" "}
                References
              </span>

              <span
                className={
                  products.length > 0
                    ? "completed"
                    : ""
                }
              >
                {products.length > 0
                  ? "✓"
                  : "○"}{" "}
                Products
              </span>

              <span
                className={
                  notes.trim()
                    ? "completed"
                    : ""
                }
              >
                {notes.trim()
                  ? "✓"
                  : "○"}{" "}
                Notes
              </span>
            </div>
          </section>

          {/* CREATIVE VISION */}
          <section className="ai-assistant-section">
            <div className="ai-assistant-heading">
              <div>
                <span>
                  AI CREATIVE ASSISTANT
                </span>

                <h2>
                  Describe your vision
                </h2>
              </div>

              <div className="ai-badge">
                AI
              </div>
            </div>

            <p className="ai-description">
              Tell the PhotoStreets team
              what you want to create.
              This vision is persisted in
              your Moodboard.
            </p>

            <textarea
              className="ai-prompt"
              value={vision}
              onChange={
                handleVisionChange
              }
              disabled={isLocked}
              placeholder="Example: I want a premium perfume campaign with a dark background, dramatic golden lighting and a cinematic luxury feeling..."
            />

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "10px",
                marginTop: "14px",
              }}
            >
              <button
                className="submit-moodboard-btn"
                type="button"
                onClick={handleGenerateCreativeDirection}
                disabled={!moodboardId || generatingDirection}
              >
                {generatingDirection
                  ? "Generating Direction..."
                  : "Generate AI Creative Direction"}
              </button>

              <button
                className="add-button"
                type="button"
                onClick={handleGenerateImage}
                disabled={!moodboardId || generatingImage}
              >
                {generatingImage
                  ? "Generating Image..."
                  : "Generate AI Image"}
              </button>
            </div>

            {aiMetadata && (
              <small
                style={{
                  display: "block",
                  marginTop: "10px",
                  color: "#999",
                }}
              >
                Direction generated with {aiMetadata.provider || "AI"}
                {aiMetadata.model ? ` (${aiMetadata.model})` : ""}
                {aiMetadata.generatedAt
                  ? ` · ${formatDate(aiMetadata.generatedAt)}`
                  : ""}
              </small>
            )}

            {creativeDirection && (
              <div
                style={{
                  marginTop: "20px",
                  padding: "18px",
                  border:
                    "1px solid rgba(255,255,255,0.08)",
                  borderRadius: "14px",
                }}
              >
                <span
                  style={{
                    display: "block",
                    marginBottom: "10px",
                    color: "#f5c400",
                    fontSize: "11px",
                    letterSpacing:
                      "1.5px",
                  }}
                >
                  CREATIVE DIRECTION
                </span>

                <div
                  style={{
                    display: "grid",
                    gap: "14px",
                    color: "#ddd",
                  }}
                >
                  {[
                    ["Concept", creativeDirection.concept],
                    ["Mood", creativeDirection.mood],
                    ["Visual Style", creativeDirection.visualStyle],
                    ["Lighting", creativeDirection.lighting],
                    ["Background", creativeDirection.background],
                    ["Composition", creativeDirection.composition],
                  ].map(([label, value]) =>
                    value ? (
                      <div key={label}>
                        <strong style={{ display: "block", marginBottom: "5px" }}>
                          {label}
                        </strong>
                        <span>{value}</span>
                      </div>
                    ) : null
                  )}

                  {Array.isArray(creativeDirection.colorPalette) &&
                    creativeDirection.colorPalette.length > 0 && (
                      <div>
                        <strong style={{ display: "block", marginBottom: "8px" }}>
                          Color Palette
                        </strong>
                        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                          {creativeDirection.colorPalette.map((color, index) => (
                            <span
                              key={`${color}-${index}`}
                              style={{
                                padding: "7px 10px",
                                borderRadius: "8px",
                                background: "rgba(255,255,255,0.07)",
                                border: "1px solid rgba(255,255,255,0.1)",
                              }}
                            >
                              {color}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                  {Array.isArray(creativeDirection.photographyGuidelines) &&
                    creativeDirection.photographyGuidelines.length > 0 && (
                      <div>
                        <strong style={{ display: "block", marginBottom: "8px" }}>
                          Photography Guidelines
                        </strong>
                        <ul style={{ margin: 0, paddingLeft: "20px", lineHeight: 1.7 }}>
                          {creativeDirection.photographyGuidelines.map((guideline, index) => (
                            <li key={`${index}-${guideline}`}>{guideline}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                </div>
              </div>
            )}
          </section>

          {/* REFERENCES */}
          <section className="moodboard-section">
            <div className="section-title">
              <div>
                <span>
                  01
                </span>

                <h2>
                  References
                </h2>
              </div>

              <button
                className="add-button"
                disabled={isLocked || uploadingReference}
                onClick={() =>
                  fileInputRef.current?.click()
                }
              >
                {uploadingReference
                  ? "Uploading..."
                  : "+ Upload Reference"}
              </button>
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              hidden
              disabled={isLocked}
              onChange={
                handleReferenceUpload
              }
            />

            <div className="reference-grid">
              {references.map(
                (reference) => {
                  const referenceId =
                    reference._id ||
                    reference.id;

                  return (
                    <div
                      className="reference-card uploaded-reference"
                      key={
                        referenceId
                      }
                      style={{
                        backgroundImage:
                          reference.previewUrl
                            ? `url(${reference.previewUrl})`
                            : "none",
                      }}
                    >
                      <div className="reference-overlay">
                        <span>
                          CLIENT REFERENCE
                        </span>

                        <strong>
                          {reference.fileName ||
                            reference.name ||
                            "Reference"}
                        </strong>

                        <button
                          className="remove-reference"
                          disabled={isLocked}
                          onClick={() =>
                            handleRemoveReference(
                              referenceId
                            )
                          }
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  );
                }
              )}

              {!isLocked && (
                <button
                  className="reference-add-card"
                  onClick={() =>
                    fileInputRef.current?.click()
                  }
                >
                  <span>
                    +
                  </span>

                  <strong>
                    Add Reference
                  </strong>

                  <small>
                    JPG, PNG or WebP
                  </small>
                </button>
              )}
            </div>
          </section>

          {/* PRODUCTS */}
          <section className="moodboard-section">
            <div className="section-title">
              <div>
                <span>
                  02
                </span>

                <h2>
                  Products
                </h2>
              </div>

              {!isLocked && (
                <button
                  className="add-button"
                  onClick={
                    openProductForm
                  }
                >
                  + Add Product
                </button>
              )}
            </div>

            {products.length > 0 && (
              <div
                style={{
                  display: "grid",
                  gap: "15px",
                }}
              >
                {products.map(
                  (
                    product,
                    index
                  ) => {
                    const productId =
                      product._id ||
                      product.id;

                    return (
                      <div
                        className="products-card"
                        key={
                          productId
                        }
                      >
                        <div className="product-placeholder">
                          {product.imageUrl ? (
                            <img loading="lazy" decoding="async"
                              src={
                                product.imageUrl
                              }
                              alt={
                                product.name
                              }
                              style={{
                                width: "100%",
                                height: "100%",
                                objectFit:
                                  "cover",
                              }}
                            />
                          ) : (
                            <span>
                              PRODUCT
                            </span>
                          )}
                        </div>

                        <div className="product-info">
                          <span>
                            PRODUCT{" "}
                            {String(
                              index + 1
                            ).padStart(
                              2,
                              "0"
                            )}
                          </span>

                          <h3>
                            {product.name ||
                              "Product"}
                          </h3>

                          {product.sku && (
                            <p>
                              SKU:{" "}
                              {
                                product.sku
                              }
                            </p>
                          )}

                          {product.requirements && (
                            <p
                              style={{
                                marginTop:
                                  "7px",
                              }}
                            >
                              {
                                product.requirements
                              }
                            </p>
                          )}

                          {!isLocked && (
                            <div
                              style={{
                                display:
                                  "flex",
                                gap: "8px",
                                marginTop:
                                  "12px",
                              }}
                            >
                              <button
                                className="remove-reference"
                                onClick={() =>
                                  handleEditProduct(
                                    product
                                  )
                                }
                              >
                                Edit
                              </button>

                              <button
                                className="remove-reference"
                                onClick={() =>
                                  handleRemoveProduct(
                                    productId
                                  )
                                }
                              >
                                Remove
                              </button>
                            </div>
                          )}
                        </div>

                        <div className="product-quantity">
                          <span>
                            QUANTITY
                          </span>

                          <strong>
                            {String(
                              product.quantity ||
                                1
                            ).padStart(
                              2,
                              "0"
                            )}
                          </strong>
                        </div>
                      </div>
                    );
                  }
                )}
              </div>
            )}

            {products.length ===
              0 &&
              !showProductForm && (
                <button
                  className="empty-product-card"
                  disabled={isLocked}
                  onClick={
                    openProductForm
                  }
                >
                  + Add Product
                </button>
              )}

            {/* PRODUCT FORM */}
            {showProductForm &&
              !isLocked && (
                <div
                  style={{
                    marginTop:
                      "15px",
                    padding:
                      "22px",
                    border:
                      "1px solid rgba(255,255,255,0.08)",
                    borderRadius:
                      "16px",
                    background:
                      "rgba(255,255,255,0.025)",
                  }}
                >
                  <div
                    style={{
                      display:
                        "grid",
                      gap: "15px",
                    }}
                  >
                    {!editingProductId && (
                      <>
                        <input
                          name="productId"
                          value={
                            productForm.productId
                          }
                          onChange={
                            handleProductInputChange
                          }
                          placeholder="Existing Product ID"
                          style={{
                            padding:
                              "13px",
                            border:
                              "1px solid rgba(255,255,255,0.1)",
                            borderRadius:
                              "9px",
                            outline:
                              "none",
                            background:
                              "#101010",
                            color:
                              "#fff",
                          }}
                        />

                        <small
                          style={{
                            color:
                              "#999",
                          }}
                        >
                          Enter the ID of
                          an existing
                          Product linked
                          to this project.
                        </small>
                      </>
                    )}

                    <input
                      name="quantity"
                      type="number"
                      min="1"
                      value={
                        productForm.quantity
                      }
                      onChange={
                        handleProductInputChange
                      }
                      placeholder="Quantity"
                      style={{
                        padding:
                          "13px",
                        border:
                          "1px solid rgba(255,255,255,0.1)",
                        borderRadius:
                          "9px",
                        outline:
                          "none",
                        background:
                          "#101010",
                        color:
                          "#fff",
                      }}
                    />

                    <textarea
                      name="requirements"
                      value={
                        productForm.requirements
                      }
                      onChange={
                        handleProductInputChange
                      }
                      placeholder="Special creative requirements for this product..."
                      style={{
                        minHeight:
                          "100px",
                        padding:
                          "13px",
                        border:
                          "1px solid rgba(255,255,255,0.1)",
                        borderRadius:
                          "9px",
                        outline:
                          "none",
                        resize:
                          "vertical",
                        background:
                          "#101010",
                        color:
                          "#fff",
                        fontFamily:
                          "inherit",
                        boxSizing:
                          "border-box",
                      }}
                    />
                  </div>

                  <div
                    style={{
                      display:
                        "flex",
                      gap: "10px",
                      marginTop:
                        "18px",
                    }}
                  >
                    <button
                      className="submit-moodboard-btn"
                      onClick={
                        handleSaveProduct
                      }
                    >
                      {editingProductId
                        ? "Update Product"
                        : "Add Product"}
                    </button>

                    <button
                      className="moodboard-cancel"
                      onClick={
                        closeProductForm
                      }
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}
          </section>

          {/* NOTES */}
          <section className="moodboard-section">
            <div className="section-title">
              <div>
                <span>
                  03
                </span>

                <h2>
                  Notes
                </h2>
              </div>
            </div>

            <div className="notes-card">
              <textarea
                value={notes}
                onChange={
                  handleNotesChange
                }
                disabled={isLocked}
                placeholder="Add creative direction, ideas, instructions, or special requirements..."
              />

              <small>
                Visible to the
                PhotoStreets production
                team.
              </small>
            </div>
          </section>

          {/* AI GENERATED IMAGES */}
          <section className="moodboard-section">
            <div className="section-title">
              <div>
                <span>04</span>
                <h2>AI Generated Images</h2>
              </div>
              <button
                className="add-button"
                type="button"
                onClick={handleGenerateImage}
                disabled={!moodboardId || generatingImage}
              >
                {generatingImage ? "Generating..." : "+ Generate Image"}
              </button>
            </div>

            {generatedImages.length === 0 ? (
              <div className="empty-product-card" style={{ cursor: "default" }}>
                <strong>No AI images yet</strong>
                <p style={{ color: "#999", marginBottom: 0 }}>
                  Generate an image from your vision and saved Creative Direction.
                </p>
              </div>
            ) : (
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                  gap: "16px",
                }}
              >
                {generatedImages.map((image, index) => (
                  <article
                    key={image._id || `${image.objectKey || "generated"}-${index}`}
                    style={{
                      overflow: "hidden",
                      border: "1px solid rgba(255,255,255,0.1)",
                      borderRadius: "14px",
                      background: "rgba(255,255,255,0.025)",
                    }}
                  >
                    {image.url ? (
                      <img loading="lazy" decoding="async"
                        src={image.url}
                        alt={`AI generated moodboard ${index + 1}`}
                        style={{
                          display: "block",
                          width: "100%",
                          aspectRatio: "4 / 3",
                          objectFit: "cover",
                        }}
                      />
                    ) : (
                      <div
                        style={{
                          display: "grid",
                          placeItems: "center",
                          minHeight: "150px",
                          padding: "18px",
                          textAlign: "center",
                          color: "#aaa",
                          background: "rgba(255,255,255,0.035)",
                        }}
                      >
                        Image URL unavailable
                        <small style={{ display: "block", marginTop: "8px" }}>
                          R2 storage/public URL may not be configured.
                        </small>
                      </div>
                    )}

                    <div style={{ padding: "14px" }}>
                      <strong>{image.model || image.provider || "AI image"}</strong>
                      <p style={{ color: "#999", fontSize: "12px", marginBottom: "8px" }}>
                        {formatDate(image.generatedAt)}
                      </p>
                      {image.objectKey && (
                        <small
                          style={{
                            display: "block",
                            color: "#888",
                            overflowWrap: "anywhere",
                          }}
                        >
                          Storage key: {image.objectKey}
                        </small>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>

          {/* ACTIONS */}
          <div className="moodboard-actions">
            <button
              className="moodboard-cancel"
              onClick={() =>
                navigate("/projects")
              }
            >
              Back to Projects
            </button>

            <div>
              <button
                className="save-draft-btn"
                disabled={
                  isLocked ||
                  savingDraft
                }
                onClick={
                  handleSaveDraft
                }
              >
                {savingDraft
                  ? "Saving..."
                  : "Save Draft"}
              </button>

              <button
                className="submit-moodboard-btn"
                disabled={
                  isLocked ||
                  submitting
                }
                onClick={
                  handleSubmit
                }
              >
                {submitting
                  ? "Submitting..."
                  : "Submit Creative Direction"}
              </button>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

export default Moodboard;