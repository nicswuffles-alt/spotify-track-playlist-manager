import { useState } from "react";
import "./App.css";

function App() {
  const [formData, setFormData] = useState({
    trackTitle: "",
    genre: "",
    artistName: "",
    rating: "",
    recordLabel: "",
    userRole: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const validateForm = () => {
    let newErrors = {};

    if (formData.trackTitle.trim().length < 3) {
      newErrors.trackTitle = "Track title must be at least 3 characters.";
    }

    if (formData.genre.trim() === "") {
      newErrors.genre = "Please enter a genre.";
    }

    if (formData.artistName.trim() === "") {
      newErrors.artistName = "Please enter an artist name.";
    }

    if (
      formData.rating === "" ||
      Number(formData.rating) < 1 ||
      Number(formData.rating) > 100
    ) {
      newErrors.rating = "Rating must be between 1 and 100.";
    }

    if (formData.recordLabel.trim() === "") {
      newErrors.recordLabel = "Please enter a record label.";
    }

    if (formData.userRole === "") {
      newErrors.userRole = "Please select a user role.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validateForm()) {
      alert("Track successfully added!");

      setFormData({
        trackTitle: "",
        genre: "",
        artistName: "",
        rating: "",
        recordLabel: "",
        userRole: "",
      });

      setErrors({});
    }
  };

  return (
    <div className="app">
      <div className="container">
        <h1>Spotify Track & Playlist Manager</h1>
        <p className="subtitle">Add and manage your favorite tracks</p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Track Title</label>
            <input
              type="text"
              name="trackTitle"
              value={formData.trackTitle}
              onChange={handleChange}
              placeholder="Enter track title"
            />
            {errors.trackTitle && (
              <span className="error">{errors.trackTitle}</span>
            )}
          </div>

          <div className="form-group">
            <label>Genre</label>
            <input
              type="text"
              name="genre"
              value={formData.genre}
              onChange={handleChange}
              placeholder="Pop, Rock, Indie, Jazz"
            />
            {errors.genre && <span className="error">{errors.genre}</span>}
          </div>

          <div className="form-group">
            <label>Artist Name</label>
            <input
              type="text"
              name="artistName"
              value={formData.artistName}
              onChange={handleChange}
              placeholder="Enter artist name"
            />
            {errors.artistName && (
              <span className="error">{errors.artistName}</span>
            )}
          </div>

          <div className="form-group">
            <label>Rating / BPM (1-100)</label>
            <input
              type="number"
              name="rating"
              value={formData.rating}
              onChange={handleChange}
              placeholder="1-100"
              min="1"
              max="100"
            />
            {errors.rating && <span className="error">{errors.rating}</span>}
          </div>

          <div className="form-group">
            <label>Record Label Name</label>
            <input
              type="text"
              name="recordLabel"
              value={formData.recordLabel}
              onChange={handleChange}
              placeholder="Enter record label"
            />
            {errors.recordLabel && (
              <span className="error">{errors.recordLabel}</span>
            )}
          </div>

          <div className="form-group">
            <label>User Role</label>

            <div className="radio-group">
              <label>
                <input
                  type="radio"
                  name="userRole"
                  value="Creator"
                  checked={formData.userRole === "Creator"}
                  onChange={handleChange}
                />
                Creator
              </label>

              <label>
                <input
                  type="radio"
                  name="userRole"
                  value="Listener"
                  checked={formData.userRole === "Listener"}
                  onChange={handleChange}
                />
                Listener
              </label>
            </div>

            {errors.userRole && (
              <span className="error">{errors.userRole}</span>
            )}
          </div>

          <button type="submit">Add Track</button>
        </form>
      </div>
    </div>
  );
}

export default App;