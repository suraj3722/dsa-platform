import { Link } from 'react-router-dom'

export default function NotFoundPage() {
    return (
        <div style={{
            display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'center',
            minHeight: '60vh', textAlign: 'center', padding: '24px',
        }}>
            <p style={{ fontSize: '64px', fontWeight: '700', color: '#3a3a4a', marginBottom: '16px' }}>
                404
            </p>
            <h1 style={{ fontSize: '20px', fontWeight: '500', color: 'white', marginBottom: '8px' }}>
                Page not found
            </h1>
            <p style={{ color: '#6b7280', marginBottom: '32px' }}>
                This page doesn't exist yet — it may be built in a future phase.
            </p>
            <Link to="/" style={{
                padding: '10px 20px', borderRadius: '8px',
                backgroundColor: '#4f6ef7', color: 'white',
                fontWeight: '500', textDecoration: 'none', fontSize: '14px',
            }}>
                Back to home
            </Link>
        </div>
    )
}