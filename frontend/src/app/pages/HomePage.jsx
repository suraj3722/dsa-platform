import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen, Cpu, TrendingUp } from 'lucide-react'
import { motion } from 'framer-motion'

const features = [
    {
        icon: BookOpen,
        title: 'Deep explanations',
        description: 'Every topic covered from intuition to optimal — brute force, better, and optimal approaches with complexity analysis.',
    },
    {
        icon: Cpu,
        title: 'Interactive visualizations',
        description: 'Step through algorithms frame by frame. Play, pause, rewind. See the data structure change in real time.',
    },
    {
        icon: TrendingUp,
        title: 'Track your progress',
        description: '674 chapters across 32 sections. Mark topics complete. Watch your roadmap fill up as you learn.',
    },
]

const cardStyle = {
    backgroundColor: '#111118',
    border: '1px solid #2a2a3a',
    borderRadius: '12px',
    padding: '20px',
    transition: 'border-color 0.2s',
}

export default function HomePage() {
    return (
        <main style={{ maxWidth: '1280px', margin: '0 auto', padding: '80px 24px' }}>

            {/* Hero */}
            <motion.div
                style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 80px' }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                {/* Badge */}
                <div style={{
                    display: 'inline-flex', alignItems: 'center', gap: '8px',
                    padding: '4px 14px', borderRadius: '999px',
                    border: '1px solid rgba(79,110,247,0.3)',
                    backgroundColor: 'rgba(79,110,247,0.08)',
                    color: '#a5b4fc', fontSize: '13px', marginBottom: '24px',
                }}>
                    <span style={{
                        width: '6px', height: '6px', borderRadius: '50%',
                        backgroundColor: '#4f6ef7',
                    }} />
                    674 chapters · 32 sections · Free forever
                </div>

                {/* Headline */}
                <h1 style={{
                    fontSize: '56px', fontWeight: '700', lineHeight: '1.1',
                    color: 'white', marginBottom: '20px', letterSpacing: '-1px',
                }}>
                    Master DSA with{' '}
                    <span style={{ color: '#4f6ef7' }}>interactive</span>{' '}
                    visualizations
                </h1>

                <p style={{
                    color: '#9ca3af', fontSize: '18px', lineHeight: '1.7',
                    marginBottom: '36px',
                }}>
                    Step-by-step animations. Deep explanations. Code walkthroughs
                    in 4 languages. Built for engineers who want to truly understand,
                    not just memorize.
                </p>

                {/* CTA buttons */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px' }}>
                    <Link to="/roadmap" style={{
                        display: 'flex', alignItems: 'center', gap: '8px',
                        padding: '12px 24px', borderRadius: '10px',
                        backgroundColor: '#4f6ef7', color: 'white',
                        fontWeight: '500', fontSize: '15px', textDecoration: 'none',
                        transition: 'background 0.15s',
                    }}>
                        Start learning <ArrowRight size={16} />
                    </Link>

                    <Link to="/learn/bubble-sort" style={{
                        display: 'flex', alignItems: 'center', gap: '8px',
                        padding: '12px 24px', borderRadius: '10px',
                        border: '1px solid #2a2a3a',
                        color: '#d1d5db', fontSize: '15px', fontWeight: '500',
                        textDecoration: 'none', transition: 'border-color 0.15s',
                    }}>
                        See a demo
                    </Link>
                </div>
            </motion.div>

            {/* Feature cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
                {features.map((f, i) => (
                    <motion.div
                        key={f.title}
                        style={cardStyle}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 * i + 0.3 }}
                    >
                        <div style={{
                            width: '36px', height: '36px', borderRadius: '8px',
                            backgroundColor: 'rgba(79,110,247,0.1)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            marginBottom: '14px',
                        }}>
                            <f.icon size={17} color="#4f6ef7" />
                        </div>
                        <h3 style={{ color: 'white', fontWeight: '500', fontSize: '15px', marginBottom: '8px' }}>
                            {f.title}
                        </h3>
                        <p style={{ color: '#6b7280', fontSize: '14px', lineHeight: '1.6' }}>
                            {f.description}
                        </p>
                    </motion.div>
                ))}
            </div>

        </main>
    )
}