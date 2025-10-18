import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'linear-gradient(135deg, var(--primary-600) 0%, var(--primary-800) 100%)',
            color: 'white',
            overflowY: 'auto'
        }}>
            {/* Header */}
            <header style={{
                padding: 'var(--space-6) var(--space-8)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                background: 'rgba(255, 255, 255, 0.1)',
                backdropFilter: 'blur(10px)',
                borderBottom: '1px solid rgba(255, 255, 255, 0.2)'
            }}>
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 'var(--space-3)'
                }}>
                    <div style={{
                        width: '48px',
                        height: '48px',
                        background: 'white',
                        borderRadius: 'var(--radius-xl)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: 'var(--text-2xl)'
                    }}>
                        💰
                    </div>
                    <div style={{
                        fontSize: 'var(--text-2xl)',
                        fontWeight: '800',
                        color: 'white'
                    }}>
                        E-Wallet Pro
                    </div>
                </div>
                <nav style={{
                    display: 'flex',
                    gap: 'var(--space-4)',
                    alignItems: 'center'
                }}>
                    <Link 
                        to="/login" 
                        style={{
                            color: 'rgba(255, 255, 255, 0.9)',
                            textDecoration: 'none',
                            fontWeight: '500',
                            padding: 'var(--space-2) var(--space-4)',
                            borderRadius: 'var(--radius-lg)',
                            transition: 'all var(--transition-fast)'
                        }}
                        onMouseOver={(e) => e.target.style.background = 'rgba(255, 255, 255, 0.1)'}
                        onMouseOut={(e) => e.target.style.background = 'transparent'}
                    >
                        Sign In
                    </Link>
                    <Link 
                        to="/register" 
                        className="btn btn-secondary"
                        style={{
                            background: 'white',
                            color: 'var(--primary-600)',
                            textDecoration: 'none'
                        }}
                    >
                        Get Started
                    </Link>
                </nav>
            </header>

            {/* Hero Section */}
            <section style={{
                padding: 'var(--space-20) var(--space-8)',
                textAlign: 'center',
                maxWidth: '1200px',
                margin: '0 auto'
            }}>
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: 'var(--space-16)',
                    alignItems: 'center'
                }}>
                    <div style={{textAlign: 'left'}}>
                        <h1 style={{
                            fontSize: 'var(--text-6xl)',
                            fontWeight: '900',
                            lineHeight: '1.1',
                            marginBottom: 'var(--space-6)',
                            background: 'linear-gradient(135deg, white 0%, rgba(255,255,255,0.8) 100%)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            backgroundClip: 'text'
                        }}>
                            The Future of Digital Banking
                        </h1>
                        <p style={{
                            fontSize: 'var(--text-xl)',
                            color: 'rgba(255, 255, 255, 0.9)',
                            marginBottom: 'var(--space-8)',
                            lineHeight: '1.6'
                        }}>
                            Send, receive, and manage your finances with bank-level security, 
                            instant transfers, and zero hidden fees. Experience the next generation 
                            of digital wallet technology.
                        </p>
                        <div style={{
                            display: 'flex',
                            gap: 'var(--space-4)',
                            flexWrap: 'wrap'
                        }}>
                            <Link 
                                to="/register" 
                                className="btn btn-lg"
                                style={{
                                    background: 'white',
                                    color: 'var(--primary-600)',
                                    textDecoration: 'none',
                                    boxShadow: 'var(--shadow-xl)'
                                }}
                            >
                                🚀 Open Account
                            </Link>
                            <Link 
                                to="/login" 
                                className="btn btn-lg btn-secondary"
                                style={{
                                    background: 'rgba(255, 255, 255, 0.1)',
                                    color: 'white',
                                    border: '2px solid rgba(255, 255, 255, 0.3)',
                                    textDecoration: 'none'
                                }}
                            >
                                🔐 Sign In
                            </Link>
                        </div>
                    </div>
                    
                    {/* Phone Mockup */}
                    <div style={{
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center'
                    }}>
                        <div style={{
                            width: '300px',
                            height: '600px',
                            background: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%)',
                            borderRadius: '40px',
                            padding: '20px',
                            backdropFilter: 'blur(10px)',
                            border: '1px solid rgba(255, 255, 255, 0.2)',
                            boxShadow: 'var(--shadow-2xl)'
                        }}>
                            <div style={{
                                width: '100%',
                                height: '100%',
                                background: 'white',
                                borderRadius: '30px',
                                padding: 'var(--space-6)',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: 'var(--space-4)'
                            }}>
                                {/* Balance Card */}
                                <div style={{
                                    background: 'var(--gradient-primary)',
                                    borderRadius: 'var(--radius-xl)',
                                    padding: 'var(--space-6)',
                                    color: 'white',
                                    textAlign: 'center'
                                }}>
                                    <div style={{
                                        fontSize: 'var(--text-sm)',
                                        opacity: '0.9',
                                        marginBottom: 'var(--space-2)'
                                    }}>
                                        Total Balance
                                    </div>
                                    <div style={{
                                        fontSize: 'var(--text-3xl)',
                                        fontWeight: '800',
                                        fontFamily: 'JetBrains Mono, monospace'
                                    }}>
                                        ₹10,65,000
                                    </div>
                                </div>
                                
                                {/* Quick Actions */}
                                <div style={{
                                    display: 'grid',
                                    gridTemplateColumns: 'repeat(3, 1fr)',
                                    gap: 'var(--space-3)'
                                }}>
                                    {['Send', 'Request', 'Top Up'].map((action, index) => (
                                        <div key={action} style={{
                                            background: 'var(--gray-50)',
                                            borderRadius: 'var(--radius-lg)',
                                            padding: 'var(--space-4)',
                                            textAlign: 'center',
                                            color: 'var(--gray-700)',
                                            fontSize: 'var(--text-sm)',
                                            fontWeight: '600'
                                        }}>
                                            {['💸', '💰', '⬆️'][index]}
                                            <div style={{marginTop: 'var(--space-1)'}}>{action}</div>
                                        </div>
                                    ))}
                                </div>
                                
                                {/* Recent Transactions */}
                                <div style={{
                                    flex: 1,
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: 'var(--space-2)'
                                }}>
                                    <div style={{
                                        fontSize: 'var(--text-sm)',
                                        fontWeight: '600',
                                        color: 'var(--gray-700)',
                                        marginBottom: 'var(--space-2)'
                                    }}>
                                        Recent Activity
                                    </div>
                                    {[
                                        { type: 'Coffee Shop', amount: '-₹375', icon: '☕' },
                                        { type: 'Salary Deposit', amount: '+₹2,65,000', icon: '💰' },
                                        { type: 'Transfer to John', amount: '-₹12,500', icon: '👤' }
                                    ].map((transaction, index) => (
                                        <div key={index} style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: 'var(--space-3)',
                                            padding: 'var(--space-2)',
                                            background: 'var(--gray-50)',
                                            borderRadius: 'var(--radius-md)'
                                        }}>
                                            <div style={{fontSize: 'var(--text-lg)'}}>{transaction.icon}</div>
                                            <div style={{flex: 1}}>
                                                <div style={{
                                                    fontSize: 'var(--text-sm)',
                                                    fontWeight: '500',
                                                    color: 'var(--gray-900)'
                                                }}>
                                                    {transaction.type}
                                                </div>
                                            </div>
                                            <div style={{
                                                fontSize: 'var(--text-sm)',
                                                fontWeight: '600',
                                                color: transaction.amount.startsWith('+') ? 'var(--success-600)' : 'var(--gray-600)'
                                            }}>
                                                {transaction.amount}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section style={{
                padding: 'var(--space-20) var(--space-8)',
                background: 'rgba(255, 255, 255, 0.05)',
                backdropFilter: 'blur(10px)'
            }}>
                <div style={{
                    maxWidth: '1200px',
                    margin: '0 auto',
                    textAlign: 'center',
                    marginBottom: 'var(--space-16)'
                }}>
                    <h2 style={{
                        fontSize: 'var(--text-4xl)',
                        fontWeight: '800',
                        marginBottom: 'var(--space-4)'
                    }}>
                        Why Choose E-Wallet Pro?
                    </h2>
                    <p style={{
                        fontSize: 'var(--text-xl)',
                        color: 'rgba(255, 255, 255, 0.8)',
                        maxWidth: '600px',
                        margin: '0 auto'
                    }}>
                        Experience the perfect blend of security, speed, and simplicity
                    </p>
                </div>
                
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
                    gap: 'var(--space-8)',
                    maxWidth: '1200px',
                    margin: '0 auto'
                }}>
                    {[
                        {
                            icon: '🔒',
                            title: 'Bank-Level Security',
                            description: 'Your money is protected by 256-bit encryption, multi-factor authentication, and advanced fraud detection systems.'
                        },
                        {
                            icon: '⚡',
                            title: 'Instant Transfers',
                            description: 'Send money to anyone, anywhere in the world in seconds. No more waiting days for transfers to complete.'
                        },
                        {
                            icon: '💎',
                            title: 'Zero Hidden Fees',
                            description: 'What you see is what you pay. No surprise charges, no monthly maintenance fees, no hidden costs.'
                        }
                    ].map((feature, index) => (
                        <div key={index} style={{
                            background: 'rgba(255, 255, 255, 0.1)',
                            borderRadius: 'var(--radius-2xl)',
                            padding: 'var(--space-8)',
                            textAlign: 'center',
                            backdropFilter: 'blur(10px)',
                            border: '1px solid rgba(255, 255, 255, 0.2)',
                            transition: 'all var(--transition-base)'
                        }}>
                            <div style={{
                                fontSize: 'var(--text-5xl)',
                                marginBottom: 'var(--space-4)'
                            }}>
                                {feature.icon}
                            </div>
                            <h3 style={{
                                fontSize: 'var(--text-2xl)',
                                fontWeight: '700',
                                marginBottom: 'var(--space-3)'
                            }}>
                                {feature.title}
                            </h3>
                            <p style={{
                                color: 'rgba(255, 255, 255, 0.8)',
                                lineHeight: '1.6'
                            }}>
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Stats Section */}
            <section style={{
                padding: 'var(--space-20) var(--space-8)',
                textAlign: 'center'
            }}>
                <div style={{
                    maxWidth: '1200px',
                    margin: '0 auto'
                }}>
                    <h2 style={{
                        fontSize: 'var(--text-4xl)',
                        fontWeight: '800',
                        marginBottom: 'var(--space-16)'
                    }}>
                        Trusted by Millions Worldwide
                    </h2>
                    
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                        gap: 'var(--space-8)'
                    }}>
                        {[
                            { number: '5M+', label: 'Active Users' },
                            { number: '₹2.3L Cr', label: 'Money Transferred' },
                            { number: '180+', label: 'Countries Supported' },
                            { number: '99.99%', label: 'Uptime Guarantee' }
                        ].map((stat, index) => (
                            <div key={index}>
                                <div style={{
                                    fontSize: 'var(--text-5xl)',
                                    fontWeight: '900',
                                    marginBottom: 'var(--space-2)',
                                    background: 'linear-gradient(135deg, white 0%, rgba(255,255,255,0.8) 100%)',
                                    WebkitBackgroundClip: 'text',
                                    WebkitTextFillColor: 'transparent',
                                    backgroundClip: 'text'
                                }}>
                                    {stat.number}
                                </div>
                                <div style={{
                                    color: 'rgba(255, 255, 255, 0.8)',
                                    fontSize: 'var(--text-lg)',
                                    fontWeight: '500'
                                }}>
                                    {stat.label}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section style={{
                padding: 'var(--space-20) var(--space-8)',
                background: 'rgba(255, 255, 255, 0.05)',
                backdropFilter: 'blur(10px)',
                textAlign: 'center'
            }}>
                <div style={{
                    maxWidth: '800px',
                    margin: '0 auto'
                }}>
                    <h2 style={{
                        fontSize: 'var(--text-4xl)',
                        fontWeight: '800',
                        marginBottom: 'var(--space-4)'
                    }}>
                        Ready to Get Started?
                    </h2>
                    <p style={{
                        fontSize: 'var(--text-xl)',
                        color: 'rgba(255, 255, 255, 0.8)',
                        marginBottom: 'var(--space-8)'
                    }}>
                        Join millions of users who trust E-Wallet Pro for their digital banking needs
                    </p>
                    <Link 
                        to="/register" 
                        className="btn btn-lg"
                        style={{
                            background: 'white',
                            color: 'var(--primary-600)',
                            textDecoration: 'none',
                            boxShadow: 'var(--shadow-xl)',
                            fontSize: 'var(--text-xl)',
                            padding: 'var(--space-5) var(--space-10)'
                        }}
                    >
                        🚀 Create Your Account Now
                    </Link>
                </div>
            </section>

            {/* Footer */}
            <footer style={{
                padding: 'var(--space-12) var(--space-8)',
                borderTop: '1px solid rgba(255, 255, 255, 0.1)',
                background: 'rgba(0, 0, 0, 0.2)'
            }}>
                <div style={{
                    maxWidth: '1200px',
                    margin: '0 auto',
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                    gap: 'var(--space-8)'
                }}>
                    <div>
                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 'var(--space-3)',
                            marginBottom: 'var(--space-4)'
                        }}>
                            <div style={{
                                width: '40px',
                                height: '40px',
                                background: 'white',
                                borderRadius: 'var(--radius-lg)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: 'var(--text-xl)'
                            }}>
                                💰
                            </div>
                            <div style={{
                                fontSize: 'var(--text-xl)',
                                fontWeight: '700'
                            }}>
                                E-Wallet Pro
                            </div>
                        </div>
                        <p style={{
                            color: 'rgba(255, 255, 255, 0.7)',
                            lineHeight: '1.6'
                        }}>
                            The future of digital payments and financial management
                        </p>
                    </div>
                    
                    <div>
                        <h4 style={{
                            fontSize: 'var(--text-lg)',
                            fontWeight: '600',
                            marginBottom: 'var(--space-4)'
                        }}>
                            Product
                        </h4>
                        <div style={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: 'var(--space-2)'
                        }}>
                            {['Features', 'Security', 'Pricing', 'API'].map(link => (
                                <button key={link} style={{
                                    color: 'rgba(255, 255, 255, 0.7)',
                                    textDecoration: 'none',
                                    transition: 'color var(--transition-fast)',
                                    background: 'none',
                                    border: 'none',
                                    cursor: 'pointer',
                                    padding: 0
                                }}>
                                    {link}
                                </button>
                            ))}
                        </div>
                    </div>
                    
                    <div>
                        <h4 style={{
                            fontSize: 'var(--text-lg)',
                            fontWeight: '600',
                            marginBottom: 'var(--space-4)'
                        }}>
                            Company
                        </h4>
                        <div style={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: 'var(--space-2)'
                        }}>
                            {['About', 'Careers', 'Contact', 'Blog'].map(link => (
                                <button key={link} style={{
                                    color: 'rgba(255, 255, 255, 0.7)',
                                    textDecoration: 'none',
                                    transition: 'color var(--transition-fast)',
                                    background: 'none',
                                    border: 'none',
                                    cursor: 'pointer',
                                    padding: 0
                                }}>
                                    {link}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
                
                <div style={{
                    borderTop: '1px solid rgba(255, 255, 255, 0.1)',
                    marginTop: 'var(--space-8)',
                    paddingTop: 'var(--space-6)',
                    textAlign: 'center',
                    color: 'rgba(255, 255, 255, 0.6)'
                }}>
                    © 2024 E-Wallet Pro. All rights reserved.
                </div>
            </footer>
        </div>
    );
};

export default Home;