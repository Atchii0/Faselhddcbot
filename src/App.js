import React, { useState, useEffect } from 'react';

function getQueryParams() {
  const params = new URLSearchParams(window.location.search);
  return {
    movie: params.get('movie') || '',
    episode: params.get('episode') || '',
  };
}

const sampleEpisodes = [
  { id: 1, title: 'Episode 1' },
  { id: 2, title: 'Episode 2' },
  { id: 3, title: 'Episode 3' },
];

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [showEpisodePopup, setShowEpisodePopup] = useState(false);
  const [selectedEpisode, setSelectedEpisode] = useState('');
  const [movie, setMovie] = useState('');
  const [episodes, setEpisodes] = useState([]);

  useEffect(() => {
    const { movie, episode } = getQueryParams();
    setMovie(movie);
    setSelectedEpisode(episode);

    // For demo, if movie contains "series", show episodes
    if (movie.toLowerCase().includes('series')) {
      setEpisodes(sampleEpisodes);
    } else {
      setEpisodes([]);
    }
  }, []);

  // Construct iframe src URL (placeholder)
  // You will need to update this with real embed URL format from Faselhd
  let iframeSrc = '';
  if (episodes.length > 0) {
    const ep = selectedEpisode || episodes[0].id;
    iframeSrc = `https://faselhd.net/embed/${movie.replaceAll(' ', '-').toLowerCase()}-episode-${ep}`;
  } else if (movie) {
    iframeSrc = `https://faselhd.net/embed/${movie.replaceAll(' ', '-').toLowerCase()}`;
  }

  return (
    <div className={darkMode ? 'dark' : 'light'}>
      <style>{`
        body, html, #root {
          margin: 0; padding: 0; height: 100%;
          font-family: Arial, sans-serif;
          background-color: var(--bg);
          color: var(--text);
        }
        .light {
          --bg: #f0f0f0;
          --text: #222;
          --popup-bg: #fff;
          --btn-bg: #ddd;
        }
        .dark {
          --bg: #121212;
          --text: #eee;
          --popup-bg: #222;
          --btn-bg: #444;
        }
        header {
          padding: 10px;
          display: flex;
          justify-content: space-between;
          background-color: var(--btn-bg);
          align-items: center;
        }
        button {
          background: var(--btn-bg);
          border: none;
          padding: 8px 12px;
          border-radius: 4px;
          cursor: pointer;
          color: var(--text);
        }
        iframe {
          display: block;
          margin: 10px auto;
          max-width: 90vw;
          height: 60vh;
          border: none;
          border-radius: 8px;
          background: black;
        }
        .popup-overlay {
          position: fixed;
          top: 0; left: 0; right: 0; bottom: 0;
          background: rgba(0,0,0,0.7);
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 10;
        }
        .popup {
          background: var(--popup-bg);
          padding: 20px;
          border-radius: 8px;
          min-width: 300px;
          text-align: center;
        }
        .episode-list button {
          margin: 5px;
        }
      `}</style>
      <header>
        <h1>FaselHD Movie Player</h1>
        <button onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? 'Light Mode' : 'Dark Mode'}
        </button>
      </header>

      {movie ? (
        <>
          <h2 style={{textAlign:'center'}}>
            {movie.replace(/-/g, ' ').toUpperCase()}
            {selectedEpisode ? ` - Episode ${selectedEpisode}` : ''}
          </h2>
          {episodes.length > 0 && (
            <button
              style={{display: 'block', margin: '0 auto 15px'}}
              onClick={() => setShowEpisodePopup(true)}
            >
              Change Episode
            </button>
          )}
          <iframe
            src={iframeSrc}
            allowFullScreen
            title="Movie Player"
          />
        </>
      ) : (
        <p style={{textAlign: 'center'}}>No movie specified. Use ?movie=movie-name in URL.</p>
      )}

      {showEpisodePopup && (
        <div className="popup-overlay" onClick={() => setShowEpisodePopup(false)}>
          <div className="popup" onClick={e => e.stopPropagation()}>
            <h3>Select Episode</h3>
            <div className="episode-list">
              {episodes.map(ep => (
                <button
                  key={ep.id}
                  onClick={() => {
                    setSelectedEpisode(ep.id.toString());
                    setShowEpisodePopup(false);
                    // Update URL query param without reload
                    const url = new URL(window.location);
                    url.searchParams.set('episode', ep.id);
                    window.history.replaceState(null, '', url.toString());
                  }}
                >
                  {ep.title}
                </button>
              ))}
            </div>
            <button onClick={() => setShowEpisodePopup(false)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
