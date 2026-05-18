import { Link } from 'react-router-dom'
import styles from './Home.module.css'

function Home() {
  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <p className={styles.subtitle}>Explora el multiverso</p>
        <h1 className={styles.title}>
          🛸 Rick <span className={styles.amp}>&</span> Morty
        </h1>
        <p className={styles.description}>
          Descubre todos los personajes de la serie. Filtra por especie
          y conoce cada detalle del universo de Rick and Morty.
        </p>
        <div className={styles.actions}>
          <Link to="/characters" className={styles.btnPrimary}>
            👾 Ver Personajes
          </Link>
          <Link to="/filter" className={styles.btnSecondary}>
            🔬 Filtrar por Especie
          </Link>
        </div>
      </section>

      <section className={styles.species}>
        <h2 className={styles.sectionTitle}>Explorar por Especie</h2>
        <div className={styles.speciesList}>
          {['Human', 'Alien', 'Humanoid', 'Robot', 'Mythological Creature', 'Animal'].map(sp => (
            <Link key={sp} to={`/filter?species=${encodeURIComponent(sp)}`} className={styles.speciesChip}>
              {sp}
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}

export default Home
