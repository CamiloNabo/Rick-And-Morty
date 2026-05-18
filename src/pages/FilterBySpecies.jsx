import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import CharacterCard from '../components/CharacterCard'
import { SPECIES_LIST } from '../utils/constants'
import styles from './FilterBySpecies.module.css'

function FilterBySpecies() {
  const [searchParams, setSearchParams] = useSearchParams()
  const species = searchParams.get('species') || ''

  const [characters, setCharacters] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!species) {
      setCharacters([])
      return
    }

    setLoading(true)
    setError(null)

    fetch(`https://rickandmortyapi.com/api/character?species=${species}`)
      .then((res) => {
        if (!res.ok) throw new Error('No se encontraron personajes para esta especie')
        return res.json()
      })
      .then((data) => {
        setCharacters(data.results)
        setLoading(false)
      })
      .catch((err) => {
        setError(err.message)
        setLoading(false)
      })
  }, [species])

  const handleSelect = (e) => {
    const value = e.target.value
    if (value) {
      setSearchParams({ species: value })
    } else {
      setSearchParams({})
    }
  }

  const handleChip = (sp) => {
    if (sp === species) {
      setSearchParams({})
    } else {
      setSearchParams({ species: sp })
    }
  }

  return (
    <div className={styles.page}>
      <h2 className={styles.title}>🔬 Filtrar por Especie</h2>

      <div className={styles.controls}>
        <select
          className={styles.select}
          value={species}
          onChange={handleSelect}
        >
          <option value="">— Todas las especies —</option>
          {SPECIES_LIST.map((sp) => (
            <option key={sp} value={sp}>{sp}</option>
          ))}
        </select>
      </div>

      <div className={styles.chips}>
        {SPECIES_LIST.map((sp) => (
          <button
            key={sp}
            className={`${styles.chip} ${sp === species ? styles.chipActive : ''}`}
            onClick={() => handleChip(sp)}
          >
            {sp}
          </button>
        ))}
      </div>

      {loading && (
        <div className={styles.center}>
          <div className={styles.spinner} />
          <p>Cargando...</p>
        </div>
      )}

      {error && (
        <div className={styles.center}>
          <p className={styles.error}>⚠️ {error}</p>
        </div>
      )}

      {!loading && !error && !species && (
        <div className={styles.center}>
          <span style={{ fontSize: '2.5rem' }}>🧬</span>
          <p>Selecciona una especie para ver los personajes</p>
        </div>
      )}

      {!loading && !error && characters.length > 0 && (
        <>
          <p className={styles.count}>
            {characters.length} personajes encontrados para <strong>{species}</strong>
          </p>
          <div className={styles.grid}>
            {characters.map((character) => (
              <CharacterCard key={character.id} character={character} />
            ))}
          </div>
        </>
      )}
    </div>
  )
}

export default FilterBySpecies
