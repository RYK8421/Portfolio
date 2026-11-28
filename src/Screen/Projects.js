import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaBuilding, FaUsers, FaGlobe, FaDesktop, FaPaw } from 'react-icons/fa';
import '../style/Projects.css';

function Projects() {
    const [filter, setFilter] = useState('all');

    const projects = [
        {
            id: 1,
            title: "RootHR Mobile",
            description: "The employee and manager app for the RootHR people platform, on iOS and Android. Employees use it every day to clock in, check shifts, book leave, track tasks, claim expenses, download payslips and sign documents, and managers handle their team's approvals without opening a desktop. I worked on the UI, navigation and new device support: a Liquid Glass tab bar on iOS built on Apple's native tab bar, a floating pill tab bar on Android built with Reanimated where the highlight follows your finger, swipe navigation between tabs, and an upgrade from Expo SDK 54 to 58 so the app switches between one-column and two-pane layouts on the folding iPhone Duo. The app also covers GPS geofence and QR code clock-in, task spaces and live timers, expense claims with receipt photos, payslips and TOIL, manager approvals, MFA, secure token storage and an offline popup that stays on top of other screens.",
            icon: <FaBuilding />,
            tech: ["React Native", "Expo SDK 58", "TypeScript", "Reanimated 4", "Gesture Handler", "TanStack Query", "Expo Router", "EAS Build"],
            category: "mobile",
            liveUrl: "#",
            githubUrl: "#",
            featured: true
        },
       
        {
            id: 2,
            title: "Blaze HR Connect",
            description: "Production HR app for Android and iOS, distributed internally to 100+ employees. Built from the ground up as one of its core developers: real-time chat with one-on-one and group messaging, typing indicators, read receipts, and online presence; posts, photo uploads, mentions, emoji reactions, threaded comments, live polls, and birthday notifications; push notifications via Firebase; 50+ REST API endpoints with JWT authentication; and a library of 15+ reusable components. Shipped with EAS Build.",
            icon: <FaUsers />,
            tech: ["React Native", "Expo", "TypeScript", "Firebase", "Redux", "Context API"],
            category: "mobile",
            liveUrl: "#",
            githubUrl: "#",
            featured: true
        },
        {
            id: 3,
            title: "Petora – Inventory Management System",
            description: "Full-stack real-time inventory management system supporting both web and mobile platforms. Features product & category management with CRUD operations, role-based authentication for Admin and Staff, real-time data synchronization using Firestore, offline support with AsyncStorage, image compression and optimization, responsive UI, and performance optimization using FlashList and caching. Built with React for web and React Native with Expo for mobile.",
            icon: <FaPaw />,
            tech: ["React", "React Native", "Expo", "Firebase", "Firestore", "Context API", "AsyncStorage"],
            category: "fullstack",
            liveUrl: "#",
            githubUrl: "#",
            featured: true
        },
        {
            id: 4,
            title: "Portfolio Website",
            description: "Responsive portfolio with animations and a downloadable CV generator, deployed with CI/CD.",
            icon: <FaGlobe />,
            tech: ["React.js", "Framer Motion", "CSS3", "Vercel"],
            category: "website",
            liveUrl: "#",
            githubUrl: "#",
            featured: true
        },
        
        {
            id: 6,
            title: "Blaze HR Desktop",
            description: "Cross-platform desktop chat app for internal communication, packaged and distributed for Windows, macOS, and Linux. Features QR code login with Google OAuth that links desktop sessions to the mobile app, and a hybrid storage architecture with auto-sync to the backend database that reduces Firebase usage costs.",
            icon: <FaDesktop />,
            tech: ["Electron", "JavaScript", "Firebase", "Vite", "REST APIs"],
            category: "desktop",
            liveUrl: "#",
            githubUrl: "#",
            featured: true
        }
    ];

    const categories = [
        { id: 'all', name: 'All' },
        { id: 'mobile', name: 'Mobile' },
        { id: 'fullstack', name: 'Full-Stack' },
        { id: 'website', name: 'Website' },
        { id: 'desktop', name: 'Desktop' }
    ];

    const filteredProjects = filter === 'all'
        ? projects
        : projects.filter(project => project.category === filter);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 50 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.6,
                ease: "easeOut"
            }
        }
    };

    return (
        <section id="projects" className="projects">
            <motion.h2
                className="section-title"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                My Projects
            </motion.h2>
            <motion.p
                className="projects-subtitle"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
            >
                Here are some of my recent works that showcase my skills and passion for development
            </motion.p>

            <motion.div
                className="filter-buttons"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
            >
                {categories.map((category) => (
                    <motion.button
                        key={category.id}
                        className={`filter-btn ${filter === category.id ? 'active' : ''}`}
                        onClick={() => setFilter(category.id)}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        {category.name}
                    </motion.button>
                ))}
            </motion.div>
            
            <div className="container">
                {/* Projects Grid */}
                <motion.div
                    className="projects-grid"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    key={filter}
                >
                    {filteredProjects.map(project => (
                        <motion.div
                            key={project.id}
                            className={`project-card ${project.featured ? 'featured' : ''}`}
                            variants={itemVariants}
                            layout
                            whileHover={{
                                scale: 1.03,
                                y: -10
                            }}
                            transition={{ type: "spring", stiffness: 300 }}
                        >
                            {project.featured && (
                                <div className="featured-badge">Featured</div>
                            )}

                            <div className="project-image">
                                <span className="project-icon">{project.icon}</span>
                            </div>

                            <div className="project-content">
                                <h3 className="project-title">{project.title}</h3>
                                <p className="project-description">{project.description}</p>

                                <div className="tech-stack">
                                    {project.tech.map((tech, index) => (
                                        <span key={index} className="tech-tag">{tech}</span>
                                    ))}
                                </div>
                            </div>

                            <div className="project-glow"></div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}

export default Projects;
