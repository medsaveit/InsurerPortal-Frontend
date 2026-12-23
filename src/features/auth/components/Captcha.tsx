import { useCallback, useEffect, useState } from 'react'
import { Icon } from '@/core/components/ui'
import styles from './Captcha.module.css'

const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
const LENGTH = 6

type CaptchaProps = {
  refreshKey?: number
}

function makeCode() {
  const bytes = new Uint32Array(LENGTH)
  crypto.getRandomValues(bytes)
  return Array.from(bytes, (b) => ALPHABET[b % ALPHABET.length]).join('')
}

export function Captcha({ refreshKey = 0 }: CaptchaProps) {
  const [code, setCode] = useState(makeCode)

  const refresh = useCallback(() => setCode(makeCode()), [])

  useEffect(() => {
    if (refreshKey > 0) refresh()
  }, [refreshKey, refresh])

  return (
    <div className={styles.wrap}>
      <div className={styles.image} aria-label={`Captcha ${code}`} role="img">
        <span>{code}</span>
      </div>
      <button type="button" className={styles.refresh} onClick={refresh} aria-label="New captcha">
        <Icon name="refresh" size={18} />
      </button>
    </div>
  )
}
