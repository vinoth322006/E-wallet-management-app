import React, { useState } from 'react';

const HelpSupportPage = () => {
    const [activeTab, setActiveTab] = useState('faq');
    const [contactForm, setContactForm] = useState({
        subject: '',
        message: '',
        priority: 'medium'
    });
    const [searchQuery, setSearchQuery] = useState('');

    const faqs = [
        {
            category: 'Account',
            questions: [
                {
                    question: 'How do I reset my password?',
                    answer: 'Go to Settings > Security Settings and click "Change Password". You can also use the "Forgot Password" link on the login page.'
                },
                {
                    question: 'How do I update my profile information?',
                    answer: 'Navigate to Profile page and click the "Edit" button to update your personal information.'
                },
                {
                    question: 'Can I change my username?',
                    answer: 'Usernames cannot be changed after account creation for security reasons. Please contact support if you need assistance.'
                }
            ]
        },
        {
            category: 'Transactions',
            questions: [
                {
                    question: 'How do I transfer money to another user?',
                    answer: 'Go to Wallet > Transfer, enter the recipient\'s account number and amount, then confirm the transaction.'
                },
                {
                    question: 'What are the transaction limits?',
                    answer: 'Default limits are ₹83,000 daily and ₹8,30,000 monthly. You can view and request changes in Settings > Transaction Limits.'
                },
                {
                    question: 'How long do transfers take?',
                    answer: 'Internal transfers are instant. External transfers may take 1-3 business days depending on the receiving bank.'
                }
            ]
        },
        {
            category: 'Security',
            questions: [
                {
                    question: 'Is my money safe?',
                    answer: 'Yes, we use bank-level security including encryption, secure authentication, and fraud monitoring to protect your funds.'
                },
                {
                    question: 'What is two-factor authentication?',
                    answer: '2FA adds an extra layer of security by requiring a second form of verification when logging in or making transactions.'
                },
                {
                    question: 'How do I report suspicious activity?',
                    answer: 'Contact support immediately through the contact form or call our security hotline at 1-800-SECURE-1.'
                }
            ]
        }
    ];

    const handleContactSubmit = (e) => {
        e.preventDefault();
        alert('Support ticket submitted successfully! We\'ll get back to you within 24 hours.');
        setContactForm({ subject: '', message: '', priority: 'medium' });
    };

    const filteredFaqs = faqs.map(category => ({
        ...category,
        questions: category.questions.filter(
            q => q.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
                 q.answer.toLowerCase().includes(searchQuery.toLowerCase())
        )
    })).filter(category => category.questions.length > 0);

    return (
        <div className="page-container">
            <div className="page-header">
                <div className="page-title-section">
                    <h1 className="page-title">🆘 Help & Support</h1>
                    <p className="page-subtitle">Get help with your E-Wallet Pro account</p>
                </div>
            </div>

            <div className="help-tabs">
                <button 
                    className={`tab-button ${activeTab === 'faq' ? 'active' : ''}`}
                    onClick={() => setActiveTab('faq')}
                >
                    📚 FAQ
                </button>
                <button 
                    className={`tab-button ${activeTab === 'contact' ? 'active' : ''}`}
                    onClick={() => setActiveTab('contact')}
                >
                    📧 Contact Support
                </button>
                <button 
                    className={`tab-button ${activeTab === 'guides' ? 'active' : ''}`}
                    onClick={() => setActiveTab('guides')}
                >
                    📖 User Guides
                </button>
            </div>

            {activeTab === 'faq' && (
                <div className="help-content">
                    <div className="search-section">
                        <div className="form-group">
                            <input
                                type="text"
                                placeholder="Search frequently asked questions..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="search-input"
                            />
                        </div>
                    </div>

                    <div className="faq-sections">
                        {filteredFaqs.map((category, categoryIndex) => (
                            <div key={categoryIndex} className="card">
                                <div className="card-header">
                                    <h3 className="card-title">{category.category}</h3>
                                </div>
                                <div className="card-body">
                                    <div className="faq-list">
                                        {category.questions.map((faq, faqIndex) => (
                                            <details key={faqIndex} className="faq-item">
                                                <summary className="faq-question">
                                                    {faq.question}
                                                </summary>
                                                <div className="faq-answer">
                                                    {faq.answer}
                                                </div>
                                            </details>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {activeTab === 'contact' && (
                <div className="help-content">
                    <div className="dashboard-grid">
                        <div className="card">
                            <div className="card-header">
                                <div className="card-icon-header">📧</div>
                                <h3 className="card-title">Contact Support</h3>
                            </div>
                            <div className="card-body">
                                <form onSubmit={handleContactSubmit}>
                                    <div className="form-group">
                                        <label>Subject</label>
                                        <input
                                            type="text"
                                            value={contactForm.subject}
                                            onChange={(e) => setContactForm({...contactForm, subject: e.target.value})}
                                            placeholder="Brief description of your issue"
                                            required
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label>Priority</label>
                                        <select
                                            value={contactForm.priority}
                                            onChange={(e) => setContactForm({...contactForm, priority: e.target.value})}
                                        >
                                            <option value="low">Low - General inquiry</option>
                                            <option value="medium">Medium - Account issue</option>
                                            <option value="high">High - Transaction problem</option>
                                            <option value="urgent">Urgent - Security concern</option>
                                        </select>
                                    </div>
                                    <div className="form-group">
                                        <label>Message</label>
                                        <textarea
                                            value={contactForm.message}
                                            onChange={(e) => setContactForm({...contactForm, message: e.target.value})}
                                            placeholder="Please describe your issue in detail..."
                                            rows="6"
                                            required
                                        />
                                    </div>
                                    <button type="submit" className="btn btn-primary">
                                        📤 Submit Support Ticket
                                    </button>
                                </form>
                            </div>
                        </div>

                        <div className="card">
                            <div className="card-header">
                                <div className="card-icon-header">📞</div>
                                <h3 className="card-title">Other Ways to Reach Us</h3>
                            </div>
                            <div className="card-body">
                                <div className="contact-methods">
                                    <div className="contact-method">
                                        <div className="contact-icon">📧</div>
                                        <div className="contact-info">
                                            <div className="contact-label">Email Support</div>
                                            <div className="contact-value">support@ewallet-pro.com</div>
                                            <div className="contact-note">Response within 24 hours</div>
                                        </div>
                                    </div>
                                    <div className="contact-method">
                                        <div className="contact-icon">📞</div>
                                        <div className="contact-info">
                                            <div className="contact-label">Phone Support</div>
                                            <div className="contact-value">1-800-EWALLET</div>
                                            <div className="contact-note">Mon-Fri 9AM-6PM EST</div>
                                        </div>
                                    </div>
                                    <div className="contact-method">
                                        <div className="contact-icon">💬</div>
                                        <div className="contact-info">
                                            <div className="contact-label">Live Chat</div>
                                            <div className="contact-value">Available in app</div>
                                            <div className="contact-note">Mon-Fri 9AM-9PM EST</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {activeTab === 'guides' && (
                <div className="help-content">
                    <div className="guides-grid">
                        <div className="guide-card">
                            <div className="guide-icon">🚀</div>
                            <h3>Getting Started</h3>
                            <p>Learn the basics of using E-Wallet Pro</p>
                            <ul>
                                <li>Creating your account</li>
                                <li>Setting up your profile</li>
                                <li>Understanding the dashboard</li>
                                <li>Security best practices</li>
                            </ul>
                        </div>
                        <div className="guide-card">
                            <div className="guide-icon">💰</div>
                            <h3>Managing Your Wallet</h3>
                            <p>Everything about wallet operations</p>
                            <ul>
                                <li>Adding funds to your wallet</li>
                                <li>Transferring money</li>
                                <li>Viewing transaction history</li>
                                <li>Setting transaction limits</li>
                            </ul>
                        </div>
                        <div className="guide-card">
                            <div className="guide-icon">🔒</div>
                            <h3>Security Features</h3>
                            <p>Keep your account safe and secure</p>
                            <ul>
                                <li>Two-factor authentication</li>
                                <li>Password management</li>
                                <li>Recognizing fraud</li>
                                <li>Account monitoring</li>
                            </ul>
                        </div>
                        <div className="guide-card">
                            <div className="guide-icon">📊</div>
                            <h3>Reports & Analytics</h3>
                            <p>Understanding your financial data</p>
                            <ul>
                                <li>Transaction reports</li>
                                <li>Spending analytics</li>
                                <li>Export options</li>
                                <li>Financial insights</li>
                            </ul>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default HelpSupportPage;