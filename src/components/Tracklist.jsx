function Tracklist({ tracks }) {
    return (
        <div className="tracklist">
            <h2>Tracklist</h2>
            {tracks.map(track => (
                <div key={track.id} className="track">
                    <h3>{track.name}</h3>
                    <p>{track.artist} - {track.album}</p>
                </div>
            ))}
        </div>
    );
}

export default Tracklist;
