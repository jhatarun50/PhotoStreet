import { Link, useNavigate } from "react-router-dom";
import Navbar from "../../../components/Navbar/Navbar";
import "./NewProject.css";

function NewProject() {
  const navigate = useNavigate();

  const handleSubmit = (event) => {
    event.preventDefault();
    alert("Project request submitted successfully.");
    navigate("/projects");
  };

  
  return (
    <>
      <Navbar />

      <main className="new-project-page">
        <div className="new-project-container">
          <Link to="/projects" className="back-link">
            ← Back to Projects
          </Link>

          <div className="new-project-header">
           
            <h1>Create New Project</h1>
            <span>
              Tell us about your next creative project.
            </span>
          </div>

          <form
            className="new-project-card"
            onSubmit={handleSubmit}
          >
            <div className="form-group">
              <label>Project Name</label>
              <input
                type="text"
                placeholder="Enter project name"
              />
            </div>

            <div className="form-group">
              <label>Project Type</label>
              <select>
                <option>Select project type</option>
                <option>Product Photography</option>
                <option>Fashion Campaign</option>
                <option>Brand Campaign</option>
                <option>Video Production</option>
                <option>Other</option>
              </select>
            </div>

            <div className="form-group">
              <label>Project Description</label>
              <textarea
                placeholder="Describe your project..."
                rows="5"
              />
            </div>
            

            <div className="form-row">
              <div className="form-group">
                <label>Preferred Shoot Date</label>
                <input
                  type="date"
                  name="shootDate"
                    placeholder="DD/MM/YYYY"

                />
              </div>

              <div className="form-group">
                <label>Expected Delivery Date</label>
                <input
                  type="date"
                  name="deliveryDate"
                    placeholder="DD/MM/YYYY"

                />
              </div>
            </div>

            <div className="form-group">
              <label>Additional Requirements</label>
              <textarea
                placeholder="Add any special requirements..."
                rows="4"
              />
            </div>

            <button
              type="submit"
              className="create-project-btn"
            >
              SUBMIT PROJECT REQUEST
            </button>
          </form>
        </div>
      </main>
    </>
  );
}

export default NewProject;