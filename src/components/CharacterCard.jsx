import { STATUS_COLORS, STATUS_LABELS, GENDER_ICONS } from '../utils/constants'
import styles from './CharacterCard.module.css'

function CharacterCard({ character }) {
  const { name, status, species, gender, image } = character

  return (
    <div className={styles.card}>
      <div className={styles.imageWrapper}>
        <img src={image} alt={name} className={styles.image} loading="lazy" />
        <div className={styles.statusBadge}>
          <span
            className={styles.statusDot}
            style={{ background: STATUS_COLORS[status] || 'var(--color-text-muted)' }}
          />
          {STATUS_LABELS[status] || status}
        </div>
      </div>

      <div className={styles.info}>
        <h3 className={styles.name}>{name}</h3>
        <div className={styles.tags}>
          <span className={styles.tag}>{species}</span>
          <span className={styles.tagGender}>
            {GENDER_ICONS[gender] || '?'} {gender}
          </span>
        </div>
      </div>
    </div>
  )
}

export default CharacterCard
