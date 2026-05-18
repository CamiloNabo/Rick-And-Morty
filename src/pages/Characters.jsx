import { useState, useEffect } from 'react'
import CharacterCard from '../components/CharacterCard'
import styles from './Characters.module.css'

function Characters() {
  const [characters, setCharacters] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [page, setPage] = useState(1)
  const [hasMore, setHasMore] = useState(false)

  useEffect(() => {
    setLoading(true)
    fetch(`https://rickandmortyapi.com/api/character?page=${page}`)
      .then((res) => {
        if (!res.ok) throw new Error('Error al obtener los personajes')
        return res.json()
      })
      .then((data) => {
        setCharacters(prev => {
          const ids = new Set(prev.map(c => c.id))
          const nuevos = data.results.filter(c => !ids.has(c.id))
          return [...prev, ...nuevos]
        })
        setHasMore(data.info.next !== null)
        setLoading(false)
      })
      .catch((err) => {
        setError(err.message)
        setLoading(false)
      })
  }, [page])

  if (error) {
    return (
      <div className={styles.center}>
        <p className={styles.error}>⚠️ {error}</p>
      </div>
    )
  }

  return (
    <div className={styles.page}>
      <h2 className={styles.title}>👾 Todos los Personajes</h2>
      <p className={styles.subtitle}>Mostrando {characters.length} personajes</p>
      <div className={styles.grid}>
        {characters.map((character) => (
          <CharacterCard key={character.id} character={character} />
        ))}
      </div>

      {loading && (
        <div className={styles.center}>
          <div className={styles.spinner} />
          <p>Cargando personajes...</p>
        </div>
      )}

      {hasMore && !loading && (
        <button
          className={styles.btnMore}
          onClick={() => setPage(page + 1)}
        >
          Cargar más personajes
        </button>
      )}
    </div>
  )
}

export default Characters