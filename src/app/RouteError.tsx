import { isRouteErrorResponse, Link, useRouteError } from 'react-router'
import { Icon } from '@/core/components/ui'
import styles from './RouteError.module.css'

export function RouteError() {
  const error = useRouteError()
  const notFound = isRouteErrorResponse(error) && error.status === 404

  return (
    <div className={styles.container}>
      <div className={styles.box}>
        <div className={styles.iconWrap}>
          <Icon name={notFound ? 'search' : 'alert'} size={56} />
        </div>

        <h1>{notFound ? 'Page Not Found' : 'Something Went Wrong'}</h1>

        <p>
          {notFound
            ? 'The page you are looking for does not exist. It may have been moved or deleted.'
            : 'An unexpected error occurred. Please try again or return to the dashboard.'}
        </p>

        <Link to="/dashboard" className={styles.button}>
          Back to Dashboard
        </Link>
      </div>
    </div>
  )
}
