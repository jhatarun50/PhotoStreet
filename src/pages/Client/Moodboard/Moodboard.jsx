import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../../../components/Navbar/Navbar";
import "./Moodboard.css";

function Moodboard() {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  const productFileInputRef = useRef(null);

  const projects = [
    {
      id: 1,
      name: "Summer Collection 2026",
      shootDate: "18 Sep 2026",
      location: "Jaipur",
      delivery: "25 Sep 2026",
    },
    {
      id: 2,
      name: "Autumn Editorial",
      shootDate: "24 Sep 2026",
      location: "Delhi",
      delivery: "30 Sep 2026",
    },
    {
      id: 3,
      name: "Urban Stories",
      shootDate: "Completed",
      location: "Mumbai",
      delivery: "Delivery in 5 days",
    },
  ];

  const [selectedProjectId, setSelectedProjectId] = useState(1);
  const [prompt, setPrompt] = useState("");
  const [suggestionsGenerated, setSuggestionsGenerated] =
    useState(false);

  const [selectedSuggestions, setSelectedSuggestions] =
    useState([]);

  const [references, setReferences] = useState([]);
  const [products, setProducts] = useState([]);

  const [showProductForm, setShowProductForm] =
    useState(false);

  const [editingProductId, setEditingProductId] =
    useState(null);

  const [productForm, setProductForm] = useState({
    name: "",
    category: "",
    quantity: 1,
    description: "",
    requirements: "",
    image: null,
  });

  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const [directionAccepted, setDirectionAccepted] =
    useState(false);

  const [showModifyBox, setShowModifyBox] =
    useState(false);

  const [modificationPrompt, setModificationPrompt] =
    useState("");

  const selectedProject = projects.find(
    (project) =>
      project.id === Number(selectedProjectId)
  );

  const suggestions = {
    "Product Style": [
      "Luxury",
      "Minimal",
      "Editorial",
      "Premium",
    ],

    Lighting: [
      "Dramatic",
      "Golden",
      "Soft Studio",
      "Natural",
    ],

    Composition: [
      "Centered",
      "Close-up",
      "Editorial",
      "Wide Frame",
    ],

    Background: [
      "Dark",
      "Clean Neutral",
      "Luxury Interior",
      "Studio",
    ],

    "Image Concept": [
      "Hero Product Shot",
      "Lifestyle Product Shot",
      "Detail Shot",
      "Editorial Campaign",
    ],

    "Video Concept": [
      "Cinematic Product Video",
      "Slow Motion Reveal",
      "Lifestyle Campaign",
      "360° Product Video",
    ],
  };

  const referencesAdded =
    references.length > 0;

  const productsAdded =
    products.length > 0;

  const completedSections = [
    referencesAdded ||
      selectedSuggestions.length > 0,

    productsAdded,

    notes.trim().length > 0,
  ];

  const completedCount =
    completedSections.filter(Boolean).length;

  const progress = Math.round(
    (completedCount / 3) * 100
  );

  const generateDirection = (inputPrompt) => {
    const text = inputPrompt.toLowerCase();

    let direction = {
      "Product Style": [
        "Premium",
        "Minimal",
      ],

      Lighting: [
        "Soft Studio",
      ],

      Composition: [
        "Editorial",
      ],

      Background: [
        "Clean Neutral",
      ],

      "Image Concept": [
        "Hero Product Shot",
        "Lifestyle Product Shot",
      ],

      "Video Concept": [
        "Cinematic Product Video",
      ],
    };

    if (
      text.includes("luxury") ||
      text.includes("premium") ||
      text.includes("high-end")
    ) {
      direction["Product Style"] = [
        "Luxury",
        "Premium",
      ];
    }

    if (
      text.includes("minimal") ||
      text.includes("clean")
    ) {
      direction["Product Style"] = [
        "Luxury",
        "Minimal",
      ];

      direction.Background = [
        "Clean Neutral",
      ];
    }

    if (
      text.includes("dramatic") ||
      text.includes("dark") ||
      text.includes("bold")
    ) {
      direction.Lighting = [
        "Dramatic",
      ];

      direction.Background = [
        "Dark",
      ];
    }

    if (
      text.includes("golden") ||
      text.includes("warm")
    ) {
      direction.Lighting = [
        "Golden",
      ];
    }

    if (
      text.includes("natural") ||
      text.includes("outdoor")
    ) {
      direction.Lighting = [
        "Natural",
      ];
    }

    if (
      text.includes("close") ||
      text.includes("detail")
    ) {
      direction.Composition = [
        "Close-up",
      ];

      direction["Image Concept"] = [
        "Detail Shot",
        "Hero Product Shot",
      ];
    }

    if (
      text.includes("lifestyle") ||
      text.includes("people")
    ) {
      direction["Image Concept"] = [
        "Lifestyle Product Shot",
        "Hero Product Shot",
      ];

      direction["Video Concept"] = [
        "Lifestyle Campaign",
      ];
    }

    if (
      text.includes("slow motion") ||
      text.includes("reveal")
    ) {
      direction["Video Concept"] = [
        "Slow Motion Reveal",
      ];
    }

    if (
      text.includes("campaign") ||
      text.includes("editorial")
    ) {
      direction.Composition = [
        "Editorial",
      ];

      direction["Image Concept"] = [
        "Hero Product Shot",
        "Lifestyle Product Shot",
        "Editorial Campaign",
      ];
    }

    const selected =
      Object.entries(direction).flatMap(
        ([category, options]) =>
          options.map(
            (option) =>
              `${category}:${option}`
          )
      );

    setSelectedSuggestions(selected);
    setSuggestionsGenerated(true);
    setDirectionAccepted(false);
  };

  const handleGenerateSuggestions = () => {
    if (!prompt.trim()) {
      alert(
        "Please describe what you want first."
      );

      return;
    }

    generateDirection(prompt);
  };

  const handleLooksGood = () => {
    setDirectionAccepted(true);
    setShowModifyBox(false);
  };

  const handleModifyDirection = () => {
    setShowModifyBox(true);
    setDirectionAccepted(false);
  };

  const handleGenerateAgain = () => {
    if (!modificationPrompt.trim()) {
      alert(
        "Please describe what you want to change."
      );

      return;
    }

    const updatedPrompt =
      `${prompt}. Modification: ${modificationPrompt}`;

    setPrompt(updatedPrompt);

    setModificationPrompt("");
    setShowModifyBox(false);

    generateDirection(updatedPrompt);
  };

  const handleReferenceUpload = (event) => {
    const files = Array.from(
      event.target.files
    );

    const imageFiles = files.filter(
      (file) =>
        file.type.startsWith("image/")
    );

    const newReferences =
      imageFiles.map(
        (file, index) => ({
          id:
            Date.now() + index,

          name:
            file.name,

          image:
            URL.createObjectURL(file),
        })
      );

    setReferences(
      (current) => [
        ...current,
        ...newReferences,
      ]
    );

    event.target.value = "";
  };

  const handleRemoveReference = (id) => {
    setReferences(
      (current) =>
        current.filter(
          (reference) =>
            reference.id !== id
        )
    );
  };

  const openProductForm = () => {
    setEditingProductId(null);

    setProductForm({
      name: "",
      category: "",
      quantity: 1,
      description: "",
      requirements: "",
      image: null,
    });

    setShowProductForm(true);
  };

  const closeProductForm = () => {
    setShowProductForm(false);
    setEditingProductId(null);
  };

  const handleProductInputChange = (
    event
  ) => {
    const {
      name,
      value,
    } = event.target;

    setProductForm(
      (current) => ({
        ...current,

        [name]:
          name === "quantity"
            ? Number(value)
            : value,
      })
    );
  };

  const handleProductImageChange = (
    event
  ) => {
    const file =
      event.target.files[0];

    if (!file) {
      return;
    }

    if (
      !file.type.startsWith("image/")
    ) {
      alert(
        "Please select an image."
      );

      return;
    }

    
    setProductForm(
      (current) => ({
        ...current,

        image: {
          name: file.name,
          url:
            URL.createObjectURL(
              file
            ),
        },
      })
    );

    event.target.value = "";
  };

  const handleSaveProduct = () => {
    if (
      !productForm.name.trim()
    ) {
      alert(
        "Please enter the product name."
      );

      return;
    }

    if (
      !productForm.category.trim()
    ) {
      alert(
        "Please enter the product category."
      );

      return;
    }

    if (
      !productForm.quantity ||
      productForm.quantity < 1
    ) {
      alert(
        "Quantity must be at least 1."
      );

      return;
    }

    if (editingProductId) {
      setProducts(
        (current) =>
          current.map(
            (product) =>
              product.id ===
              editingProductId
                ? {
                    ...product,
                    ...productForm,
                  }
                : product
          )
      );
    } else {
      setProducts(
        (current) => [
          ...current,

          {
            id: Date.now(),
            ...productForm,
          },
        ]
      );
    }

    closeProductForm();
  };

  const handleEditProduct = (
    product
  ) => {
    setEditingProductId(
      product.id
    );

    setProductForm({
      name: product.name,
      category: product.category,
      quantity: product.quantity,
      description:
        product.description,
      requirements:
        product.requirements,
      image: product.image,
    });

    setShowProductForm(true);
  };

  const handleRemoveProduct = (
    id
  ) => {
    setProducts(
      (current) =>
        current.filter(
          (product) =>
            product.id !== id
        )
    );
  };

  const handleSubmit = () => {
    if (!prompt.trim()) {
      alert(
        "Please add your creative direction."
      );

      return;
    }

    if (
      selectedSuggestions.length ===
        0 &&
      references.length === 0
    ) {
      alert(
        "Please generate a creative direction or add a reference."
      );

      return;
    }

    if (
      suggestionsGenerated &&
      !directionAccepted
    ) {
      alert(
        "Please review and accept the creative direction before submitting."
      );

      return;
    }

    setSubmitted(true);
  };

  if (submitted) {
    return (
      <>
        <Navbar />

        <main className="moodboard-page">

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
                  {selectedProject.name}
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

        </main>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <main className="moodboard-page">

        <div className="moodboard-container">

          <div className="moodboard-header">

            <div>

              <span className="moodboard-label">
                AI CREATIVE WORKSPACE
              </span>

              <h1>
                Moodboard
              </h1>

              <p>
                Describe your vision and let
                AI help you build your
                creative direction.
              </p>

            </div>

            <div className="moodboard-status">

              <span>
                DRAFT
              </span>

              <strong>
                {progress}%
              </strong>

            </div>

          </div>

          <section className="moodboard-project">

            <div className="project-selector">

              <span>
                SELECT PROJECT
              </span>

              <select
                value={
                  selectedProjectId
                }
                onChange={(event) =>
                  setSelectedProjectId(
                    event.target.value
                  )
                }
              >

                {projects.map(
                  (project) => (
                    <option
                      key={
                        project.id
                      }
                      value={
                        project.id
                      }
                    >
                      {
                        project.name
                      }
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
                {
                  selectedProject.name
                }
              </h2>

            </div>

            <div className="project-meta">

              <div>
                <span>
                  SHOOT DATE
                </span>

                <strong>
                  {
                    selectedProject.shootDate
                  }
                </strong>
              </div>

              <div>
                <span>
                  LOCATION
                </span>

                <strong>
                  {
                    selectedProject.location
                  }
                </strong>
              </div>

              <div>
                <span>
                  DELIVERY
                </span>

                <strong>
                  {
                    selectedProject.delivery
                  }
                </strong>
              </div>

            </div>

          </section>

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
                Complete the sections before
                submitting.
              </p>

            </div>

            <div className="progress-track">

              <div
                className="progress-fill"
                style={{
                  width:
                    `${progress}%`,
                }}
              ></div>

            </div>

            <div className="progress-items">

              <span
                className={
                  referencesAdded ||
                  selectedSuggestions.length >
                    0
                    ? "completed"
                    : ""
                }
              >
                {
                  referencesAdded ||
                  selectedSuggestions.length >
                    0
                    ? "✓"
                    : "○"
                }{" "}
                References
              </span>

              <span
                className={
                  productsAdded
                    ? "completed"
                    : ""
                }
              >
                {
                  productsAdded
                    ? "✓"
                    : "○"
                }{" "}
                Products
              </span>

              <span
                className={
                  notes.trim()
                    ? "completed"
                    : ""
                }
              >
                {
                  notes.trim()
                    ? "✓"
                    : "○"
                }{" "}
                Notes
              </span>

            </div>

          </section>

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
              Tell us what you want to
              create. AI will understand
              your vision and create a
              complete creative direction.
            </p>

            <textarea
              className="ai-prompt"
              value={prompt}
              onChange={(event) =>
                setPrompt(
                  event.target.value
                )
              }
              placeholder="Example: I want a premium perfume campaign with a dark background, dramatic golden lighting and a cinematic luxury feeling..."
            ></textarea>

            <button
              className="generate-btn"
              onClick={
                handleGenerateSuggestions
              }
            >
              ✦ Generate Creative Direction
            </button>

          </section>

          {suggestionsGenerated && (
            <section className="suggestions-section">

              <div className="section-title">

                <div>

                  <span>
                    AI
                  </span>

                  <h2>
                    Let's Shape It
                  </h2>

                </div>

              </div>

              <p className="suggestions-description">
                We've shaped your vision
                into a complete creative
                direction. Review it before
                moving forward.
              </p>

              <div className="suggestion-groups">

                {Object.entries(
                  suggestions
                ).map(
                  ([category]) => {

                    const selectedOptions =
                      selectedSuggestions
                        .filter(
                          (item) =>
                            item.startsWith(
                              `${category}:`
                            )
                        )
                        .map(
                          (item) =>
                            item.replace(
                              `${category}:`,
                              ""
                            )
                        );

                    return (
                      <div
                        className="suggestion-group"
                        key={
                          category
                        }
                      >

                        <div className="suggestion-group-header">

                          <span>
                            {category}
                          </span>

                        </div>

                        <div className="suggestion-options">

                          {selectedOptions.map(
                            (option) => (
                              <div
                                className="suggestion-option selected"
                                key={
                                  option
                                }
                              >

                                <span>
                                  ✓
                                </span>

                                {option}

                              </div>
                            )
                          )}

                        </div>

                      </div>
                    );
                  }
                )}

              </div>

              <div
                style={{
                  display:
                    "flex",
                  gap:
                    "12px",
                  marginTop:
                    "24px",
                  flexWrap:
                    "wrap",
                }}
              >

                <button
                  className="submit-moodboard-btn"
                  onClick={
                    handleLooksGood
                  }
                >
                  {directionAccepted
                    ? "✓ Direction Accepted"
                    : "✦ Looks Good"}
                </button>

                <button
                  className="moodboard-cancel"
                  onClick={
                    handleModifyDirection
                  }
                >
                  Modify Direction
                </button>

              </div>

              {showModifyBox && (
                <div
                  style={{
                    marginTop:
                      "20px",
                    padding:
                      "20px",
                    border:
                      "1px solid rgba(255, 255, 255, 0.08)",
                    borderRadius:
                      "16px",
                    background:
                      "rgba(255, 255, 255, 0.025)",
                  }}
                >

                  <span
                    style={{
                      display:
                        "block",
                      fontSize:
                        "11px",
                      letterSpacing:
                        "1.5px",
                      color:
                        "#f5c400",
                      marginBottom:
                        "10px",
                    }}
                  >
                    MODIFY YOUR DIRECTION
                  </span>

                  <textarea
                    value={
                      modificationPrompt
                    }
                    onChange={(
                      event
                    ) =>
                      setModificationPrompt(
                        event.target.value
                      )
                    }
                    placeholder="Tell us what you would like to change..."
                    style={{
                      width:
                        "100%",
                      minHeight:
                        "110px",
                      padding:
                        "14px",
                      border:
                        "1px solid rgba(255,255,255,0.1)",
                      borderRadius:
                        "10px",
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

                  <button
                    className="submit-moodboard-btn"
                    style={{
                      marginTop:
                        "12px",
                    }}
                    onClick={
                      handleGenerateAgain
                    }
                  >
                    ✦ Generate Again
                  </button>

                </div>
              )}

            </section>
          )}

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
                onClick={() =>
                  fileInputRef.current.click()
                }
              >
                + Upload Reference
              </button>

            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              multiple
              hidden
              onChange={
                handleReferenceUpload
              }
            />

            <div className="reference-grid">

              {references.map(
                (reference) => (
                  <div
                    className="reference-card uploaded-reference"
                    key={
                      reference.id
                    }
                    style={{
                      backgroundImage:
                        `url(${reference.image})`,
                    }}
                  >

                    <div className="reference-overlay">

                      <span>
                        CLIENT REFERENCE
                      </span>

                      <strong>
                        {
                          reference.name
                        }
                      </strong>

                      <button
                        className="remove-reference"
                        onClick={() =>
                          handleRemoveReference(
                            reference.id
                          )
                        }
                      >
                        Remove
                      </button>

                    </div>

                  </div>
                )
              )}

              <button
                className="reference-add-card"
                onClick={() =>
                  fileInputRef.current.click()
                }
              >

                <span>
                  +
                </span>

                <strong>
                  Add Reference
                </strong>

                <small>
                  Upload inspiration images
                </small>

              </button>

            </div>

          </section>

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

              <button
                className="add-button"
                onClick={
                  openProductForm
                }
              >
                + Add Product
              </button>

            </div>

            {products.length >
              0 && (
              <div
                style={{
                  display:
                    "grid",
                  gap:
                    "15px",
                }}
              >

                {products.map(
                  (
                    product,
                    index
                  ) => (
                    <div
                      className="products-card"
                      key={
                        product.id
                      }
                    >

                      <div
                        className="product-placeholder"
                        style={
                          product.image
                            ? {
                                backgroundImage:
                                  `url(${product.image.url})`,
                                backgroundSize:
                                  "cover",
                                backgroundPosition:
                                  "center",
                              }
                            : {}
                        }
                      >
                        {!product.image && (
                          <span>
                            PRODUCT
                          </span>
                        )}
                      </div>

                      <div className="product-info">

                        <span>
                          PRODUCT{" "}
                          {String(
                            index +
                              1
                          ).padStart(
                            2,
                            "0"
                          )}
                        </span>

                        <h3>
                          {
                            product.name
                          }
                        </h3>

                        <p>
                          {
                            product.category
                          }

                          {product.description
                            ? ` · ${product.description}`
                            : ""}
                        </p>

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

                        <div
                          style={{
                            display:
                              "flex",
                            gap:
                              "8px",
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
                                product.id
                              )
                            }
                          >
                            Remove
                          </button>

                        </div>

                      </div>

                      <div className="product-quantity">

                        <span>
                          QUANTITY
                        </span>

                        <strong>
                          {String(
                            product.quantity
                          ).padStart(
                            2,
                            "0"
                          )}
                        </strong>

                      </div>

                    </div>
                  )
                )}

              </div>
            )}

            {products.length ===
              0 &&
              !showProductForm && (
                <button
                  className="empty-product-card"
                  onClick={
                    openProductForm
                  }
                >
                  + Add Product
                </button>
              )}

            {showProductForm && (
              <div
                style={{
                  marginTop:
                    "15px",
                  padding:
                    "22px",
                  border:
                    "1px solid rgba(255, 255, 255, 0.08)",
                  borderRadius:
                    "16px",
                  background:
                    "rgba(255, 255, 255, 0.025)",
                }}
              >

                <div
                  style={{
                    display:
                      "grid",
                    gridTemplateColumns:
                      "repeat(2, 1fr)",
                    gap:
                      "15px",
                  }}
                >

                  <input
                    name="name"
                    value={
                      productForm.name
                    }
                    onChange={
                      handleProductInputChange
                    }
                    placeholder="Product name"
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

                  <input
                    name="category"
                    value={
                      productForm.category
                    }
                    onChange={
                      handleProductInputChange
                    }
                    placeholder="Category"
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

                  <button
                    type="button"
                    className="empty-product-card"
                    style={{
                      minHeight:
                        "45px",
                    }}
                    onClick={() =>
                      productFileInputRef.current.click()
                    }
                  >
                    {productForm.image
                      ? productForm.image.name
                      : "+ Add Product Image"}
                  </button>

                  <input
                    ref={
                      productFileInputRef
                    }
                    type="file"
                    accept="image/*"
                    hidden
                    onChange={
                      handleProductImageChange
                    }
                  />

                  <textarea
                    name="description"
                    value={
                      productForm.description
                    }
                    onChange={
                      handleProductInputChange
                    }
                    placeholder="Product description"
                    style={{
                      gridColumn:
                        "1 / -1",
                      minHeight:
                        "90px",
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

                  <textarea
                    name="requirements"
                    value={
                      productForm.requirements
                    }
                    onChange={
                      handleProductInputChange
                    }
                    placeholder="Special requirements"
                    style={{
                      gridColumn:
                        "1 / -1",
                      minHeight:
                        "90px",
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
                    gap:
                      "10px",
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
                      : "Save Product"}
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
                onChange={(event) =>
                  setNotes(
                    event.target.value
                  )
                }
                placeholder="Add creative direction, ideas, instructions, or special requirements..."
              ></textarea>

              <small>
                Visible to the PhotoStreets
                production team.
              </small>

            </div>

          </section>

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

              <button className="save-draft-btn">
                Save Draft
              </button>

              <button
                className="submit-moodboard-btn"
                onClick={
                  handleSubmit
                }
              >
                Submit Creative Direction
              </button>

            </div>

          </div>

        </div>

      </main>
    </>
  );
}

export default Moodboard;