import TrackListing from "./TrackListing";

function Playlist({ playlist }) {
    return (
        <div className="playlist">
            <h2>Playlist</h2>
            <TrackListing tracks={playlist} />
        </div>
    );
}

export default Playlist;
