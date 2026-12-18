import TrackListing from './TrackListing';

function SearchResults({ results }) {
    return (
        <>
            <h2>Results</h2>
            <TrackListing tracks={results} />
        </>
    );
}

export default SearchResults;