import { useState } from 'react';

function AddMovie({ addMovie }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [posterURL, setPosterURL] = useState('');
  const [rating, setRating] = useState('7');
  const [trailerURL, setTrailerURL] = useState('');

  // Accept a YouTube video link and convert it into an iframe-friendly embed URL.
  function toEmbedURL(value) {
    if (!value.trim()) return '';
    try {
      const url = new URL(value.trim());
      let videoId = '';
      if (['youtube.com', 'www.youtube.com', 'm.youtube.com', 'youtube-nocookie.com', 'www.youtube-nocookie.com'].includes(url.hostname)) {
        if (url.pathname === '/watch') videoId = url.searchParams.get('v') || '';
        else if (url.pathname.startsWith('/embed/')) videoId = url.pathname.split('/')[2];
        else if (url.pathname.startsWith('/shorts/')) videoId = url.pathname.split('/')[2];
      } else if (url.hostname === 'youtu.be' || url.hostname === 'www.youtu.be') {
        videoId = url.pathname.slice(1).split('/')[0];
      }
      return /^[a-zA-Z0-9_-]{11}$/.test(videoId)
        ? `https://www.youtube-nocookie.com/embed/${videoId}` : null;
    } catch {
      return null;
    }
  }

  function handleSubmit(event) {
    event.preventDefault();

    const embedURL = toEmbedURL(trailerURL);
    if (embedURL === null) {
      alert('Please enter a valid YouTube video or embed link.');
      return;
    }

    // The form creates a movie and sends it to the parent App component.
    addMovie({
      title: title.trim(),
      description: description.trim(),
      posterURL: posterURL.trim() || 'https://placehold.co/600x800/172235/ffffff?text=My+Movie',
      rating: Number(rating),
      trailerURL: embedURL,
    });

    setTitle('');
    setDescription('');
    setPosterURL('');
    setRating('7');
    setTrailerURL('');
  }

  return (
    <section className="add-panel">
      <div>
        <h2>Add a movie</h2>
        <p>Build your own collection.</p>
      </div>
      <form onSubmit={handleSubmit} className="movie-form">
        <label>
          <span>Movie title</span>
          <input required value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Enter movie title" />
        </label>
        <label>
          <span>Rating (0 to 10)</span>
          <input required type="number" min="0" max="10" step="0.1" value={rating} onChange={(e) => setRating(e.target.value)} />
        </label>
        <label className="wide">
          <span>Description</span>
          <textarea required rows="3" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="What is the movie about?" />
        </label>
        <label className="wide">
          <span>Poster image URL (optional)</span>
          <input type="url" value={posterURL} onChange={(e) => setPosterURL(e.target.value)} placeholder="https://example.com/poster.jpg" />
        </label>
        <label className="wide">
          <span>YouTube trailer link (optional)</span>
          <input type="url" value={trailerURL} onChange={(e) => setTrailerURL(e.target.value)} placeholder="https://www.youtube.com/watch?v=..." />
        </label>
        <button type="submit" className="primary-button">+ Add Movie</button>
      </form>
    </section>
  );
}

export default AddMovie;
