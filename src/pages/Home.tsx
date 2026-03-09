import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Target, ShieldCheck, Activity, BrainCircuit } from 'lucide-react';
import './Home.css';

const Home: React.FC = () => {
    return (
        <main className="home">
            {/* Hero Section */}
            <section className="hero">
                <div className="bg-grid"></div>
                <div className="hero-glow"></div>
                <div className="container hero-container animate-fade-in">
                    <div className="hero-badge">
                        <span className="badge-dot"></span>
                        SAP Silver Partner | Elite Enterprise Consulting
                    </div>
                    <h1 className="hero-title">
                        <span className="text-gradient">AI-Powered</span> Financial <br />
                        Transformation with SAP
                    </h1>
                    <p className="hero-subtitle">
                        Helping finance leaders in Utilities, Telecom, and Insurance reinvent their operations through AI innovation and deep SAP expertise.
                    </p>
                    <div className="hero-cta-group">
                        <Link to="/contact" className="btn btn-primary btn-lg">
                            Book a Consultation <ChevronRight size={20} />
                        </Link>
                        <Link to="/solutions" className="btn btn-outline btn-lg">
                            Explore Solutions
                        </Link>
                    </div>

                    <div className="hero-stats glass-panel">
                        <div className="stat-item">
                            <h3>100+</h3>
                            <p>Years Collective SAP Experience</p>
                        </div>
                        <div className="stat-divider"></div>
                        <div className="stat-item">
                            <h3>40%</h3>
                            <p>Faster Financial Closing Times</p>
                        </div>
                        <div className="stat-divider"></div>
                        <div className="stat-item">
                            <h3>100%</h3>
                            <p>Enterprise Success Rate</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Pillars Section */}
            <section className="section bg-secondary">
                <div className="container">
                    <div className="section-header text-center">
                        <h2 className="section-title">The Noshtek <span className="text-gradient">Advantage</span></h2>
                        <p className="section-desc">Boutique agility backed by global enterprise expertise.</p>
                    </div>

                    <div className="feature-grid">
                        <div className="feature-card glass-panel group">
                            <div className="icon-wrapper"><BrainCircuit size={32} /></div>
                            <h3>AI-Driven Innovation</h3>
                            <p>We supercharge standard SAP implementations with predictive analytics and intelligent automation to solve complex financial challenges.</p>
                        </div>
                        <div className="feature-card glass-panel group">
                            <div className="icon-wrapper"><Target size={32} /></div>
                            <h3>Deep SAP Expertise</h3>
                            <p>Mastery in S/4HANA Finance, BRIM, and PaPM. Leveraging 100+ years of collective experience to minimize project risk.</p>
                        </div>
                        <div className="feature-card glass-panel group">
                            <div className="icon-wrapper"><ShieldCheck size={32} /></div>
                            <h3>Industry Specialised</h3>
                            <p>We don't do one-size-fits-all. Precise, purpose-built solutions for Utilities, Telecom, and Insurance sectors.</p>
                        </div>
                        <div className="feature-card glass-panel group">
                            <div className="icon-wrapper"><Activity size={32} /></div>
                            <h3>High-Touch Delivery</h3>
                            <p>Direct attention from senior practitioners from strategy through execution. Boutique agility, enterprise payload.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="section cta-section">
                <div className="cta-glow"></div>
                <div className="container text-center">
                    <h2 className="cta-title">Ready to Transform Your Finance Operations?</h2>
                    <p className="cta-desc">Join enterprise leaders who have revolutionized their SAP ecosystem with Noshtek.</p>
                    <Link to="/contact" className="btn btn-primary btn-lg cta-btn">
                        Speak to Our Experts <ChevronRight size={20} />
                    </Link>
                </div>
            </section>
        </main>
    );
};

export default Home;
