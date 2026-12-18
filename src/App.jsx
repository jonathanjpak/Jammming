import { useState, useContext } from 'react'
import SearchBar from './components/SearchBar';
import Playlist from './components/Playlist';
import SearchResults from './components/SearchResults';
import './App.css'

function App() {
  const [searchResults, setSearchResults] = useState([]);
  const hardCodeTracklist = [
    {
      name: 'Futures',
      artist: 'Jimmy Eat World',
      album: 'Futures',
      id: 1
    },
    {
      name: 'Pain',
      artist: 'Jimmy Eat World',
      album: 'Bleed American',
      id: 2
    },
    {
      name: 'The Middle',
      artist: 'Jimmy Eat World',
      album: 'Bleed American',
      id: 3
    }
  ];

  return (
    <>
      <h1 className="app-title">Ja<span className="title-highlight">mmm</span>ing</h1>
      <SearchBar />
      <section className="lists">
        <SearchResults results={hardCodeTracklist} />
        <Playlist playlist={hardCodeTracklist} />
      </section>
    </>
  )
}

export default App
