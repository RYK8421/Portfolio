import { motion } from 'framer-motion';
import { FaReact, FaMobileAlt, FaFire, FaBolt } from 'react-icons/fa';
import '../style/About.css';

function About() {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.3
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 50 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.8,
                ease: "easeOut"
            }
        }
    };

    const stats = [
        { number: '2+', label: 'Years Experience' },
        { number: '3', label: 'Production Apps' },
        { number: '100+', label: 'Daily Users' },
        { number: '50+', label: 'API Endpoints' }
    ];

    return (
        <section id="about" className="about-section">
            <motion.h2
                className="section-title"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                About Me
            </motion.h2>

            <motion.div
                className="about-container"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
            >
                <div className="about-content">
                    <motion.div className="about-text" variants={itemVariants}>
                        <motion.h3
                            className="about-subtitle"
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.2, delay: 0.2 }}
                        >
                            React Native Developer | Mobile (Android & iOS)
                        </motion.h3>

                        <motion.p
                            className="about-description"
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.2, delay: 0.1 }}
                        >
                            Hello! I'm <span className="highlight">Ridu Krishna</span>, a React Native Developer with 2+ years
                            of professional experience building and shipping cross-platform mobile apps for Android and iOS
                            using React Native, Expo, and TypeScript. I work across state management (Redux, Context API,
                            React Query), performance optimization, debugging, and app releases through EAS Build, and I take
                            features from development through testing and deployment.
                        </motion.p>

                        <motion.p
                            className="about-description"
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.2, delay: 0.1 }}
                        >
                            I'm currently at RootHR, building a production HR app on the App Store and Google Play with
                            geofenced attendance, shift scheduling, and digital signatures. Before that, at Impetors, I built
                            Blaze HR Connect, an HR app used by 100+ employees daily with real-time chat, push notifications,
                            and 50+ REST API integrations, plus Blaze HR Desktop, an Electron chat app for Windows, macOS, and
                            Linux. I'm keen to build consumer-facing, high-performance entertainment and video-streaming products.
                        </motion.p>

                        <motion.div
                            className="stats-grid"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.2, delay: 0.1 }}
                        >
                            {stats.map((stat, index) => (
                                <motion.div
                                    key={stat.label}
                                    className="stat-item"
                                    whileHover={{ scale: 1.05 }}
                                    transition={{ type: "spring", stiffness: 300 }}
                                >
                                    <motion.div
                                        className="stat-number"
                                        initial={{ scale: 0 }}
                                        whileInView={{ scale: 1 }}
                                        transition={{
                                            duration: 0.1,
                                            delay: 0.2 + index * 0.1,
                                            type: "spring",
                                            stiffness: 150
                                        }}
                                    >
                                        {stat.number}
                                    </motion.div>
                                    <div className="stat-label">{stat.label}</div>
                                </motion.div>
                            ))}
                        </motion.div>
                    </motion.div>

                    <motion.div
                        className="about-visual"
                        variants={itemVariants}
                    >
                        <div className="visual-container">
                            <div className="floating-card card-1">
                                <div className="card-content">
                                    <span className="card-icon"><FaReact /></span>
                                    <span>React Native</span>
                                </div>
                            </div>
                            <div className="floating-card card-2">
                                <div className="card-content">
                                    <span className="card-icon"><FaMobileAlt /></span>
                                    <span>Mobile Apps</span>
                                </div>
                            </div>
                            <div className="floating-card card-3">
                                <div className="card-content">
                                    <span className="card-icon"><FaFire /></span>
                                    <span>Firebase</span>
                                </div>
                            </div>
                            <div className="floating-card card-4">
                                <div className="card-content">
                                    <span className="card-icon"><FaBolt /></span>
                                    <span>Electron</span>
                                </div>
                            </div>
                            <div className="main-visual">
                                <div className="code-window">
                                    <div className="window-header">
                                        <div className="window-dots">
                                            <span></span>
                                            <span></span>
                                            <span></span>
                                        </div>
                                        <div className="window-title">about-me.js</div>
                                    </div>
                                    <div className="code-content">
                                    <pre>{`const developer = {
  name: "Ridu Krishna",
  role: "React Native Developer",
  location: "Kerala, India",
  currently: "RootHR",
  skills: ["React Native", "Expo", "TypeScript", "Redux"],
  platforms: ["Android", "iOS"],
  openTo: "Relocating to Mumbai"
};`}</pre>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </motion.div>
        </section>
    );
}

export default About;