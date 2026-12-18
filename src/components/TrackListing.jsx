import Track from './Track';

function TrackListing({ tracks }) {
    console.log(tracks);
    return (
        <>
            <div className="track-list">
                {tracks.map(track => (
                    <Track key={track.id} track={track} />
                ))}
            </div>
        </>
    );
}

export default TrackListing;