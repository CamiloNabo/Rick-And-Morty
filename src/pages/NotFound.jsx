import { Link } from 'react-router-dom'
import styles from './NotFound.module.css'

function NotFound() {
  return (
    <div className={styles.page}>
      <h1 className={styles.code}>404</h1>
      <h2 className={styles.title}>¡Te perdiste en el multiverso!</h2>
      <p className={styles.description}>
        Esta dimensión no existe. Rick probablemente sepa cómo regresar, pero nosotros no.
      </p>
      <Link to="/" className={styles.btn}>
        🏠 Volver al inicio
      </Link>
    </div>
  )
}

export default NotFound
