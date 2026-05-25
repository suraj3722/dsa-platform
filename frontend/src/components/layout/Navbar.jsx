import { Link, useLocation } from 'react-router-dom'
import { BookOpen, Map, Code2 } from 'lucide-react'

const navLinks = [
    { to: '/roadmap', label: 'Roadmap', icon: Map },
    { to: '/learn', label: 'Learn', icon: BookOpen },
    { to: '/practice', label: 'Practice', icon: Code2 },
]

export default function Navbar() {
    const { pathname } = useLocation()

    return (
        <header style={{
            position: 'sticky',
            top: 0,
            zIndex: 50,
            borderBottom: '1px solid #2a2a3a',
            backgroundColor: 'rgba(10, 10, 15, 0.85)',
            backdropFilter: 'blur(12px)',
        }}>
            <div style={{
                maxWidth: '1280px',
                margin: '0 auto',
                padding: '0 24px',
                height: '56px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
            }}>

                {/* Logo */}
                <Link to="/" style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    fontWeight: '600',
                    color: 'white',
                    textDecoration: 'none',
                    fontSize: '15px',
                }}>
                    <div style={{
                        width: '28px', height: '28px',
                        borderRadius: '8px',
                        backgroundColor: '#4f6ef7',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: '13px', fontWeight: '700', color: 'white',
                    }}>D</div>
                    DSA Platform
                </Link>

                {/* Nav links */}
                <nav style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    {navLinks.map(({ to, label, icon: Icon }) => {
                        const isActive = pathname.startsWith(to)
                        return (
                            <Link key={to} to={to} style={{
                                display: 'flex', alignItems: 'center', gap: '6px',
                                padding: '6px 12px', borderRadius: '8px',
                                fontSize: '14px', textDecoration: 'none',
                                transition: 'all 0.15s',
                                backgroundColor: isActive ? '#1a1a24' : 'transparent',
                                color: isActive ? 'white' : '#9ca3af',
                            }}>
                                <Icon size={14} />
                                {label}
                            </Link>
                        )
                    })}
                </nav>

                {/* Auth buttons */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Link to="/login" style={{
                        padding: '6px 14px', borderRadius: '8px',
                        fontSize: '14px', textDecoration: 'none',
                        color: '#9ca3af', fontWeight: '500',
                        transition: 'color 0.15s',
                    }}>Log in</Link>

                    <Link to="/signup" style={{
                        padding: '6px 14px', borderRadius: '8px',
                        fontSize: '14px', textDecoration: 'none',
                        backgroundColor: '#4f6ef7', color: 'white',
                        fontWeight: '500', transition: 'background 0.15s',
                    }}>Sign up</Link>
                </div>

            </div>
        </header>
    )
}