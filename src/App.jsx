import { useState } from "react";
import TrackTable from "./TrackTable";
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
  const [tracks, setTracks] = useState([]);
  const [selectedTrack, setSelectedTrack] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });

    setErrors({
      ...errors,
      [name]: "",
    });
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.trackTitle.trim()) {
      newErrors.trackTitle = "Track title is required.";
    }

    if (!formData.genre.trim()) {
      newErrors.genre = "Genre is required.";
    }

    if (!formData.artistName.trim()) {
      newErrors.artistName = "Artist name is required.";
    }

    if (!formData.rating) {
      newErrors.rating = "Rating / BPM is required.";
    } else if (
      Number(formData.rating) < 1 ||
      Number(formData.rating) > 100
    ) {
      newErrors.rating = "Rating must be between 1 and 100.";
    }

    if (!formData.recordLabel.trim()) {
      newErrors.recordLabel = "Record label is required.";
    }

    if (!formData.userRole) {
      newErrors.userRole = "Please select a user role.";
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validateForm();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const newTrack = {
      ...formData,
      id: Date.now(),
    };

    setTracks([...tracks, newTrack]);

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
  };

  const handleSelectTrack = (track) => {
    setSelectedTrack(track);
    console.log("Selected track:", track);
  };

  return (
    <div className="app">
      <div className="container">
        <h1>Spotify Track & Playlist Manager</h1>
        <p className="subtitle">
          Add and manage your favorite tracks
        </p>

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
            {errors.genre && (
              <span className="error">{errors.genre}</span>
            )}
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
            {errors.rating && (
              <span className="error">{errors.rating}</span>
            )}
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

        <TrackTable
          tracks={tracks}
          onSelectTrack={handleSelectTrack}
        />

        {selectedTrack && (
          <div className="selected-track">
            <h3>Selected Track</h3>
            <p>
              <strong>Track:</strong> {selectedTrack.trackTitle}
            </p>
            <p>
              <strong>Artist:</strong> {selectedTrack.artistName}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;