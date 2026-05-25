import { Router } from 'express'

const router = Router()

router.get('/health', (req, res) => {
    res.json({
        success: true,
        message: 'DSA Platform API is running',
        timestamp: new Date().toISOString(),
        environment: process.env.NODE_ENV,
    })
})

// Uncomment each route as you build each phase:
// import authRoutes from './auth.routes.js'        // Phase 2
// import topicRoutes from './topic.routes.js'       // Phase 4
// import questionRoutes from './question.routes.js' // Phase 6
// import progressRoutes from './progress.routes.js' // Phase 7
// router.use('/auth', authRoutes)

export default router