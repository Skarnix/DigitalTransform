// Initialize AOS (Animate On Scroll)
document.addEventListener('DOMContentLoaded', function() {
    AOS.init({
        duration: 800,
        easing: 'ease-out-cubic',
        once: true,
        offset: 100
    });

    // Initialize all components
    initNavigation();
    initMetricsAnimation();
    initModalSystem();
    initContactForm();
    initSmoothScrolling();
    initBarAnimations();
    initProgressAnimations();
});

// Navigation functionality
function initNavigation() {
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
    }

    // Close mobile menu when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });

    // Change navbar style on scroll
    window.addEventListener('scroll', () => {
        const navbar = document.getElementById('navbar');
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(15, 15, 35, 0.98)';
            navbar.style.backdropFilter = 'blur(15px)';
        } else {
            navbar.style.background = 'rgba(15, 15, 35, 0.95)';
            navbar.style.backdropFilter = 'blur(10px)';
        }
    });
}

// Smooth scrolling functionality
function initSmoothScrolling() {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Function for button scrolling
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Metrics animation
function initMetricsAnimation() {
    const metricCards = document.querySelectorAll('.metric-card');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const valueElement = entry.target.querySelector('.metric-value');
                if (valueElement && !valueElement.hasAttribute('data-animated')) {
                    const targetValue = parseInt(valueElement.getAttribute('data-target'));
                    animateValue(valueElement, 0, targetValue, 2000);
                    valueElement.setAttribute('data-animated', 'true');
                }
            }
        });
    }, { threshold: 0.5 });

    metricCards.forEach(card => {
        observer.observe(card);
    });
}

// Animate number values
function animateValue(element, start, end, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        element.textContent = Math.floor(progress * (end - start) + start);
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}

// Bar animations
function initBarAnimations() {
    const bars = document.querySelectorAll('.bar-fill');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bar = entry.target;
                const width = bar.getAttribute('data-width');
                if (width && !bar.hasAttribute('data-animated')) {
                    setTimeout(() => {
                        bar.style.width = width + '%';
                        bar.setAttribute('data-animated', 'true');
                    }, 200);
                }
            }
        });
    }, { threshold: 0.3 });

    bars.forEach(bar => {
        observer.observe(bar);
    });
}

// Progress ring animations
function initProgressAnimations() {
    const progressRings = document.querySelectorAll('.progress-circle');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const circle = entry.target;
                if (!circle.hasAttribute('data-animated')) {
                    circle.style.strokeDashoffset = '188';
                    circle.setAttribute('data-animated', 'true');
                }
            }
        });
    }, { threshold: 0.5 });

    progressRings.forEach(ring => {
        observer.observe(ring);
    });
}

// Modal system for solution details
function initModalSystem() {
    const modal = document.getElementById('solutionModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalBody = document.getElementById('modalBody');
    
    // Close modal when clicking outside
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeSolutionModal();
        }
    });

    // Close modal with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.style.display === 'block') {
            closeSolutionModal();
        }
    });
}

// Show solution details modal
function showSolutionDetails(solutionType) {
    const modal = document.getElementById('solutionModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalBody = document.getElementById('modalBody');

    const solutionData = getSolutionData(solutionType);
    
    modalTitle.textContent = solutionData.title;
    modalBody.innerHTML = solutionData.content;
    
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

// Close solution modal
function closeSolutionModal() {
    const modal = document.getElementById('solutionModal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Get solution data for modals
function getSolutionData(solutionType) {
    const solutions = {
        attendance: {
            title: 'Advanced Attendance System',
            content: `
                <div class="solution-detail">
                    <h3>Transform Your Workforce Management</h3>
                    <p>Our state-of-the-art attendance system revolutionizes how you track and manage employee time, bringing precision and efficiency to your operations.</p>
                    
                    <div class="feature-grid">
                        <div class="feature-item">
                            <i class="fas fa-fingerprint"></i>
                            <h4>Biometric Integration</h4>
                            <p>Fingerprint and facial recognition technology for secure, accurate time tracking</p>
                        </div>
                        <div class="feature-item">
                            <i class="fas fa-mobile-alt"></i>
                            <h4>Mobile Check-in</h4>
                            <p>GPS-enabled mobile app for remote workers and field staff attendance</p>
                        </div>
                        <div class="feature-item">
                            <i class="fas fa-chart-bar"></i>
                            <h4>Real-time Analytics</h4>
                            <p>Live dashboards showing attendance patterns, overtime, and productivity metrics</p>
                        </div>
                        <div class="feature-item">
                            <i class="fas fa-calendar-alt"></i>
                            <h4>Leave Management</h4>
                            <p>Automated leave approval workflows with balance tracking and notifications</p>
                        </div>
                        <div class="feature-item">
                            <i class="fas fa-clock"></i>
                            <h4>Shift Scheduling</h4>
                            <p>Smart scheduling system with conflict detection and optimization</p>
                        </div>
                        <div class="feature-item">
                            <i class="fas fa-file-export"></i>
                            <h4>Payroll Integration</h4>
                            <p>Seamless integration with payroll systems for accurate salary calculations</p>
                        </div>
                        <div class="feature-item">
                            <i class="fas fa-shield-alt"></i>
                            <h4>Compliance Tracking</h4>
                            <p>Automated compliance reporting for labor laws and regulations</p>
                        </div>
                        <div class="feature-item">
                            <i class="fas fa-bell"></i>
                            <h4>Smart Notifications</h4>
                            <p>Instant alerts for late arrivals, early departures, and policy violations</p>
                        </div>
                    </div>
                    
                    <div class="solution-metrics">
                        <h4>Expected Results:</h4>
                        <ul>
                            <li>95% reduction in attendance errors</li>
                            <li>80% time savings in payroll processing</li>
                            <li>60% improvement in workforce productivity</li>
                            <li>Complete elimination of buddy punching</li>
                            <li>100% accurate overtime calculations</li>
                        </ul>
                    </div>
                </div>
            `
        },
        hr: {
            title: 'Intelligent HR Recruitment System',
            content: `
                <div class="solution-detail">
                    <h3>Revolutionize Your Hiring Process</h3>
                    <p>Our AI-powered recruitment system streamlines every aspect of hiring, from sourcing to onboarding, ensuring you find the best talent faster.</p>
                    
                    <div class="feature-grid">
                        <div class="feature-item">
                            <i class="fas fa-search"></i>
                            <h4>AI-Powered Sourcing</h4>
                            <p>Intelligent candidate matching using machine learning algorithms</p>
                        </div>
                        <div class="feature-item">
                            <i class="fas fa-filter"></i>
                            <h4>Automated Screening</h4>
                            <p>Resume parsing and skill assessment with customizable filters</p>
                        </div>
                        <div class="feature-item">
                            <i class="fas fa-video"></i>
                            <h4>Video Interviews</h4>
                            <p>Integrated video conferencing with recording and evaluation tools</p>
                        </div>
                        <div class="feature-item">
                            <i class="fas fa-tasks"></i>
                            <h4>Interview Scheduling</h4>
                            <p>Automated scheduling with calendar integration and reminders</p>
                        </div>
                        <div class="feature-item">
                            <i class="fas fa-star"></i>
                            <h4>Candidate Rating</h4>
                            <p>Collaborative evaluation system with scoring and feedback</p>
                        </div>
                        <div class="feature-item">
                            <i class="fas fa-envelope"></i>
                            <h4>Communication Hub</h4>
                            <p>Centralized messaging system for candidate communication</p>
                        </div>
                        <div class="feature-item">
                            <i class="fas fa-database"></i>
                            <h4>Talent Pool</h4>
                            <p>Build and maintain a database of qualified candidates for future roles</p>
                        </div>
                        <div class="feature-item">
                            <i class="fas fa-user-plus"></i>
                            <h4>Onboarding Automation</h4>
                            <p>Streamlined onboarding process with document management</p>
                        </div>
                    </div>
                    
                    <div class="solution-metrics">
                        <h4>Expected Results:</h4>
                        <ul>
                            <li>60% faster recruitment process</li>
                            <li>75% reduction in time-to-hire</li>
                            <li>50% improvement in candidate quality</li>
                            <li>90% reduction in manual screening time</li>
                            <li>85% increase in hiring manager satisfaction</li>
                        </ul>
                    </div>
                </div>
            `
        },
        dashboard: {
            title: 'Employee Performance Dashboard',
            content: `
                <div class="solution-detail">
                    <h3>Empower Your Team with Real-time Insights</h3>
                    <p>Our comprehensive employee dashboard provides actionable insights into performance, engagement, and productivity, driving organizational success.</p>
                    
                    <div class="feature-grid">
                        <div class="feature-item">
                            <i class="fas fa-tachometer-alt"></i>
                            <h4>Performance Metrics</h4>
                            <p>Real-time KPI tracking with customizable performance indicators</p>
                        </div>
                        <div class="feature-item">
                            <i class="fas fa-trophy"></i>
                            <h4>Goal Tracking</h4>
                            <p>Set, monitor, and achieve individual and team objectives</p>
                        </div>
                        <div class="feature-item">
                            <i class="fas fa-chart-line"></i>
                            <h4>Productivity Analytics</h4>
                            <p>Detailed analytics on work patterns and efficiency trends</p>
                        </div>
                        <div class="feature-item">
                            <i class="fas fa-comments"></i>
                            <h4>360° Feedback</h4>
                            <p>Comprehensive feedback system from peers, managers, and subordinates</p>
                        </div>
                        <div class="feature-item">
                            <i class="fas fa-graduation-cap"></i>
                            <h4>Skill Development</h4>
                            <p>Personalized learning paths and skill gap analysis</p>
                        </div>
                        <div class="feature-item">
                            <i class="fas fa-award"></i>
                            <h4>Recognition System</h4>
                            <p>Peer-to-peer recognition and achievement tracking</p>
                        </div>
                        <div class="feature-item">
                            <i class="fas fa-calendar-check"></i>
                            <h4>Time Management</h4>
                            <p>Task tracking and time optimization recommendations</p>
                        </div>
                        <div class="feature-item">
                            <i class="fas fa-heartbeat"></i>
                            <h4>Wellness Tracking</h4>
                            <p>Employee wellness metrics and work-life balance monitoring</p>
                        </div>
                    </div>
                    
                    <div class="solution-metrics">
                        <h4>Expected Results:</h4>
                        <ul>
                            <li>40% improvement in employee engagement</li>
                            <li>30% increase in productivity</li>
                            <li>65% better goal achievement rates</li>
                            <li>50% reduction in turnover</li>
                            <li>80% improvement in performance visibility</li>
                        </ul>
                    </div>
                </div>
            `
        },
        inventory: {
            title: 'Smart Inventory Management System',
            content: `
                <div class="solution-detail">
                    <h3>Optimize Your Inventory Operations</h3>
                    <p>Our intelligent inventory management system provides real-time visibility and control over your stock, reducing costs and preventing shortages.</p>
                    
                    <div class="feature-grid">
                        <div class="feature-item">
                            <i class="fas fa-barcode"></i>
                            <h4>Barcode & RFID</h4>
                            <p>Advanced scanning technology for accurate stock tracking</p>
                        </div>
                        <div class="feature-item">
                            <i class="fas fa-chart-pie"></i>
                            <h4>Real-time Analytics</h4>
                            <p>Live inventory levels with demand forecasting and trend analysis</p>
                        </div>
                        <div class="feature-item">
                            <i class="fas fa-bell"></i>
                            <h4>Automated Alerts</h4>
                            <p>Smart notifications for low stock, expiry dates, and reorder points</p>
                        </div>
                        <div class="feature-item">
                            <i class="fas fa-truck"></i>
                            <h4>Supply Chain Integration</h4>
                            <p>Seamless connection with suppliers for automated procurement</p>
                        </div>
                        <div class="feature-item">
                            <i class="fas fa-warehouse"></i>
                            <h4>Multi-location Management</h4>
                            <p>Centralized control across multiple warehouses and locations</p>
                        </div>
                        <div class="feature-item">
                            <i class="fas fa-calculator"></i>
                            <h4>Cost Optimization</h4>
                            <p>ABC analysis and economic order quantity calculations</p>
                        </div>
                        <div class="feature-item">
                            <i class="fas fa-clipboard-list"></i>
                            <h4>Cycle Counting</h4>
                            <p>Automated cycle counting schedules with variance reporting</p>
                        </div>
                        <div class="feature-item">
                            <i class="fas fa-mobile-alt"></i>
                            <h4>Mobile Accessibility</h4>
                            <p>Mobile app for warehouse staff with offline capabilities</p>
                        </div>
                    </div>
                    
                    <div class="solution-metrics">
                        <h4>Expected Results:</h4>
                        <ul>
                            <li>30% reduction in inventory costs</li>
                            <li>95% improvement in stock accuracy</li>
                            <li>50% reduction in stockouts</li>
                            <li>70% faster order fulfillment</li>
                            <li>60% reduction in carrying costs</li>
                        </ul>
                    </div>
                </div>
            `
        },
        supplier: {
            title: 'Supplier Management & Procurement System',
            content: `
                <div class="solution-detail">
                    <h3>Streamline Your Supplier Relationships</h3>
                    <p>Our comprehensive supplier management system optimizes procurement processes, ensures quality standards, and builds stronger vendor relationships.</p>
                    
                    <div class="feature-grid">
                        <div class="feature-item">
                            <i class="fas fa-handshake"></i>
                            <h4>Vendor Portal</h4>
                            <p>Centralized platform for supplier communication and collaboration</p>
                        </div>
                        <div class="feature-item">
                            <i class="fas fa-star-half-alt"></i>
                            <h4>Performance Scoring</h4>
                            <p>Automated supplier performance evaluation and rating system</p>
                        </div>
                        <div class="feature-item">
                            <i class="fas fa-shopping-cart"></i>
                            <h4>E-Procurement</h4>
                            <p>Digital procurement workflows with approval hierarchies</p>
                        </div>
                        <div class="feature-item">
                            <i class="fas fa-file-contract"></i>
                            <h4>Contract Management</h4>
                            <p>Digital contract repository with renewal alerts and compliance tracking</p>
                        </div>
                        <div class="feature-item">
                            <i class="fas fa-gavel"></i>
                            <h4>E-Auction Platform</h4>
                            <p>Reverse auction functionality for competitive bidding</p>
                        </div>
                        <div class="feature-item">
                            <i class="fas fa-shield-check"></i>
                            <h4>Quality Assurance</h4>
                            <p>Quality control workflows with inspection and approval processes</p>
                        </div>
                        <div class="feature-item">
                            <i class="fas fa-chart-bar"></i>
                            <h4>Spend Analytics</h4>
                            <p>Detailed spending analysis with category management insights</p>
                        </div>
                        <div class="feature-item">
                            <i class="fas fa-exclamation-triangle"></i>
                            <h4>Risk Management</h4>
                            <p>Supplier risk assessment and mitigation strategies</p>
                        </div>
                    </div>
                    
                    <div class="solution-metrics">
                        <h4>Expected Results:</h4>
                        <ul>
                            <li>25% cost savings on procurement</li>
                            <li>60% faster purchase order processing</li>
                            <li>90% improvement in supplier compliance</li>
                            <li>40% reduction in procurement cycle time</li>
                            <li>80% increase in supplier satisfaction</li>
                        </ul>
                    </div>
                </div>
            `
        },
        production: {
            title: 'Production Management & Optimization',
            content: `
                <div class="solution-detail">
                    <h3>Maximize Manufacturing Efficiency</h3>
                    <p>Our advanced production management system optimizes manufacturing workflows, reduces waste, and ensures quality output with real-time monitoring.</p>
                    
                    <div class="feature-grid">
                        <div class="feature-item">
                            <i class="fas fa-cogs"></i>
                            <h4>Workflow Automation</h4>
                            <p>Automated production scheduling with resource optimization</p>
                        </div>
                        <div class="feature-item">
                            <i class="fas fa-eye"></i>
                            <h4>Real-time Monitoring</h4>
                            <p>Live production tracking with IoT sensor integration</p>
                        </div>
                        <div class="feature-item">
                            <i class="fas fa-check-circle"></i>
                            <h4>Quality Control</h4>
                            <p>Automated quality checkpoints with statistical process control</p>
                        </div>
                        <div class="feature-item">
                            <i class="fas fa-wrench"></i>
                            <h4>Maintenance Scheduling</h4>
                            <p>Predictive maintenance with equipment health monitoring</p>
                        </div>
                        <div class="feature-item">
                            <i class="fas fa-boxes"></i>
                            <h4>Material Requirements</h4>
                            <p>MRP integration with automatic material planning</p>
                        </div>
                        <div class="feature-item">
                            <i class="fas fa-stopwatch"></i>
                            <h4>OEE Tracking</h4>
                            <p>Overall Equipment Effectiveness monitoring and optimization</p>
                        </div>
                        <div class="feature-item">
                            <i class="fas fa-recycle"></i>
                            <h4>Waste Reduction</h4>
                            <p>Lean manufacturing principles with waste tracking</p>
                        </div>
                        <div class="feature-item">
                            <i class="fas fa-chart-line"></i>
                            <h4>Performance Analytics</h4>
                            <p>Production KPIs with trend analysis and reporting</p>
                        </div>
                    </div>
                    
                    <div class="solution-metrics">
                        <h4>Expected Results:</h4>
                        <ul>
                            <li>35% increase in production efficiency</li>
                            <li>45% reduction in manufacturing waste</li>
                            <li>90% improvement in on-time delivery</li>
                            <li>50% reduction in machine downtime</li>
                            <li>70% better resource utilization</li>
                        </ul>
                    </div>
                </div>
            `
        },
        crm: {
            title: 'Advanced Sales CRM System',
            content: `
                <div class="solution-detail">
                    <h3>Supercharge Your Sales Performance</h3>
                    <p>Our comprehensive CRM system transforms how you manage customer relationships, track sales opportunities, and drive revenue growth.</p>
                    
                    <div class="feature-grid">
                        <div class="feature-item">
                            <i class="fas fa-users"></i>
                            <h4>Customer 360° View</h4>
                            <p>Complete customer profiles with interaction history and preferences</p>
                        </div>
                        <div class="feature-item">
                            <i class="fas fa-chart-pie"></i>
                            <h4>Sales Pipeline</h4>
                            <p>Visual pipeline management with stage tracking and forecasting</p>
                        </div>
                        <div class="feature-item">
                            <i class="fas fa-robot"></i>
                            <h4>Lead Automation</h4>
                            <p>Automated lead scoring and nurturing workflows</p>
                        </div>
                        <div class="feature-item">
                            <i class="fas fa-calendar-alt"></i>
                            <h4>Activity Management</h4>
                            <p>Task scheduling, follow-ups, and meeting coordination</p>
                        </div>
                        <div class="feature-item">
                            <i class="fas fa-envelope"></i>
                            <h4>Email Integration</h4>
                            <p>Email tracking, templates, and automated campaigns</p>
                        </div>
                        <div class="feature-item">
                            <i class="fas fa-chart-bar"></i>
                            <h4>Sales Analytics</h4>
                            <p>Comprehensive sales reporting with performance insights</p>
                        </div>
                        <div class="feature-item">
                            <i class="fas fa-mobile-alt"></i>
                            <h4>Mobile CRM</h4>
                            <p>Full-featured mobile app for sales teams on the go</p>
                        </div>
                        <div class="feature-item">
                            <i class="fas fa-plug"></i>
                            <h4>Third-party Integration</h4>
                            <p>Seamless integration with marketing and accounting tools</p>
                        </div>
                    </div>
                    
                    <div class="solution-metrics">
                        <h4>Expected Results:</h4>
                        <ul>
                            <li>50% increase in lead conversion</li>
                            <li>35% improvement in sales cycle time</li>
                            <li>60% better customer retention</li>
                            <li>75% increase in sales productivity</li>
                            <li>90% improvement in forecast accuracy</li>
                        </ul>
                    </div>
                </div>
            `
        },
        flow: {
            title: 'Business Process Flow Management',
            content: `
                <div class="solution-detail">
                    <h3>Optimize Your Business Workflows</h3>
                    <p>Our intelligent flow management system eliminates bottlenecks, automates processes, and ensures smooth operations across your organization.</p>
                    
                    <div class="feature-grid">
                        <div class="feature-item">
                            <i class="fas fa-project-diagram"></i>
                            <h4>Process Mapping</h4>
                            <p>Visual workflow designer with drag-and-drop functionality</p>
                        </div>
                        <div class="feature-item">
                            <i class="fas fa-play-circle"></i>
                            <h4>Workflow Automation</h4>
                            <p>Automated task routing and approval processes</p>
                        </div>
                        <div class="feature-item">
                            <i class="fas fa-stopwatch"></i>
                            <h4>Bottleneck Detection</h4>
                            <p>Real-time identification and resolution of process delays</p>
                        </div>
                        <div class="feature-item">
                            <i class="fas fa-bell"></i>
                            <h4>Smart Notifications</h4>
                            <p>Automated alerts and escalations for time-sensitive tasks</p>
                        </div>
                        <div class="feature-item">
                            <i class="fas fa-clipboard-check"></i>
                            <h4>Task Management</h4>
                            <p>Centralized task assignment and progress tracking</p>
                        </div>
                        <div class="feature-item">
                            <i class="fas fa-chart-line"></i>
                            <h4>Process Analytics</h4>
                            <p>Performance metrics and continuous improvement insights</p>
                        </div>
                        <div class="feature-item">
                            <i class="fas fa-sync-alt"></i>
                            <h4>System Integration</h4>
                            <p>Seamless connection with existing business applications</p>
                        </div>
                        <div class="feature-item">
                            <i class="fas fa-history"></i>
                            <h4>Audit Trail</h4>
                            <p>Complete process history and compliance documentation</p>
                        </div>
                    </div>
                    
                    <div class="solution-metrics">
                        <h4>Expected Results:</h4>
                        <ul>
                            <li>70% reduction in process bottlenecks</li>
                            <li>55% faster process completion</li>
                            <li>85% improvement in process visibility</li>
                            <li>40% reduction in operational costs</li>
                            <li>90% increase in process compliance</li>
                        </ul>
                    </div>
                </div>
            `
        },
        mis: {
            title: 'Central MIS & Business Intelligence',
            content: `
                <div class="solution-detail">
                    <h3>Unified Business Intelligence Platform</h3>
                    <p>Our comprehensive MIS system provides real-time insights across all business operations, enabling data-driven decision making.</p>
                    
                    <div class="feature-grid">
                        <div class="feature-item">
                            <i class="fas fa-tachometer-alt"></i>
                            <h4>Executive Dashboard</h4>
                            <p>Real-time KPI monitoring with customizable executive views</p>
                        </div>
                        <div class="feature-item">
                            <i class="fas fa-chart-line"></i>
                            <h4>Advanced Analytics</h4>
                            <p>Predictive analytics and trend forecasting capabilities</p>
                        </div>
                        <div class="feature-item">
                            <i class="fas fa-database"></i>
                            <h4>Data Integration</h4>
                            <p>Unified data warehouse with ETL processes</p>
                        </div>
                        <div class="feature-item">
                            <i class="fas fa-file-alt"></i>
                            <h4>Automated Reporting</h4>
                            <p>Scheduled reports with customizable formats and distribution</p>
                        </div>
                        <div class="feature-item">
                            <i class="fas fa-search"></i>
                            <h4>Self-Service BI</h4>
                            <p>User-friendly tools for creating custom reports and dashboards</p>
                        </div>
                        <div class="feature-item">
                            <i class="fas fa-mobile-alt"></i>
                            <h4>Mobile Intelligence</h4>
                            <p>Mobile-optimized dashboards for executives on the go</p>
                        </div>
                        <div class="feature-item">
                            <i class="fas fa-bell"></i>
                            <h4>Alert System</h4>
                            <p>Intelligent alerts for KPI thresholds and anomalies</p>
                        </div>
                        <div class="feature-item">
                            <i class="fas fa-lock"></i>
                            <h4>Data Security</h4>
                            <p>Role-based access control with data encryption</p>
                        </div>
                    </div>
                    
                    <div class="solution-metrics">
                        <h4>Expected Results:</h4>
                        <ul>
                            <li>100% real-time business visibility</li>
                            <li>80% faster decision-making process</li>
                            <li>65% improvement in data accuracy</li>
                            <li>90% reduction in reporting time</li>
                            <li>75% increase in data-driven decisions</li>
                        </ul>
                    </div>
                </div>
            `
        },
        checklists: {
            title: 'Quality Control & Compliance Checklists',
            content: `
                <div class="solution-detail">
                    <h3>Ensure Consistent Quality & Compliance</h3>
                    <p>Our comprehensive checklist system standardizes quality control processes and ensures regulatory compliance across all operations.</p>
                    
                    <div class="feature-grid">
                        <div class="feature-item">
                            <i class="fas fa-clipboard-list"></i>
                            <h4>Digital Checklists</h4>
                            <p>Customizable digital forms with conditional logic</p>
                        </div>
                        <div class="feature-item">
                            <i class="fas fa-camera"></i>
                            <h4>Photo Documentation</h4>
                            <p>Image capture and annotation for visual compliance</p>
                        </div>
                        <div class="feature-item">
                            <i class="fas fa-signature"></i>
                            <h4>Digital Signatures</h4>
                            <p>Electronic signatures with timestamp and location tracking</p>
                        </div>
                        <div class="feature-item">
                            <i class="fas fa-exclamation-triangle"></i>
                            <h4>Non-Compliance Alerts</h4>
                            <p>Immediate notifications for failed inspections or issues</p>
                        </div>
                        <div class="feature-item">
                            <i class="fas fa-tasks"></i>
                            <h4>Corrective Actions</h4>
                            <p>Automated workflow for issue resolution and follow-up</p>
                        </div>
                        <div class="feature-item">
                            <i class="fas fa-calendar-check"></i>
                            <h4>Scheduled Inspections</h4>
                            <p>Automated scheduling with reminder notifications</p>
                        </div>
                        <div class="feature-item">
                            <i class="fas fa-chart-bar"></i>
                            <h4>Compliance Analytics</h4>
                            <p>Detailed reporting on compliance rates and trends</p>
                        </div>
                        <div class="feature-item">
                            <i class="fas fa-sync"></i>
                            <h4>Real-time Sync</h4>
                            <p>Offline capability with automatic synchronization</p>
                        </div>
                    </div>
                    
                    <div class="solution-metrics">
                        <h4>Expected Results:</h4>
                        <ul>
                            <li>85% reduction in compliance errors</li>
                            <li>70% improvement in audit readiness</li>
                            <li>90% increase in process standardization</li>
                            <li>60% faster issue resolution</li>
                            <li>95% reduction in paper-based processes</li>
                        </ul>
                    </div>
                </div>
            `
        }
    };

    return solutions[solutionType] || {
        title: 'Solution Details',
        content: '<p>Solution details coming soon...</p>'
    };
}

// Contact form handling
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleContactSubmit();
        });
    }
}

// Handle contact form submission
function handleContactSubmit() {
    const form = document.getElementById('contactForm');
    const formData = new FormData(form);
    
    // Get form values
    const name = formData.get('name');
    const company = formData.get('company');
    const email = formData.get('email');
    const phone = formData.get('phone') || 'Not provided';
    const solutions = Array.from(form.querySelectorAll('select[name="solutions"] option:checked')).map(option => option.text).join(', ') || 'Not specified';
    const message = formData.get('message') || 'No additional message';
    
    // Compose email content
    const emailSubject = `Digital Transformation Inquiry from ${name} (${company})`;
    const emailBody = `
Dear Team,

I am interested in your digital transformation solutions.

Contact Details:
- Name: ${name}
- Company: ${company}
- Email: ${email}
- Phone: ${phone}

Interested Solutions:
${solutions}

Message:
${message}

Please contact me to discuss how your solutions can help transform our business operations.

Best regards,
${name}
${company}
    `.trim();
    
    // Create mailto link
    const mailtoLink = `mailto:sudarshankarn@gmail.com?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;
    
    // Open email client
    window.location.href = mailtoLink;
    
    // Show success message
    showSuccessMessage();
    
    // Reset form
    form.reset();
}

// Show success message
function showSuccessMessage() {
    const successDiv = document.createElement('div');
    successDiv.className = 'success-message';
    successDiv.innerHTML = `
        <div class="success-content">
            <i class="fas fa-check-circle"></i>
            <h3>Thank You!</h3>
            <p>Your inquiry has been sent. We'll get back to you within 24 hours.</p>
        </div>
    `;
    
    document.body.appendChild(successDiv);
    
    setTimeout(() => {
        successDiv.remove();
    }, 5000);
}

// Add CSS for success message dynamically
const successMessageCSS = `
.success-message {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.8);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 3000;
    backdrop-filter: blur(10px);
    animation: fadeIn 0.3s ease;
}

.success-content {
    background: linear-gradient(135deg, #1a1a2e, #16213e);
    padding: 3rem;
    border-radius: 20px;
    text-align: center;
    border: 1px solid rgba(76, 175, 80, 0.3);
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.5);
}

.success-content i {
    font-size: 4rem;
    color: #4CAF50;
    margin-bottom: 1rem;
}

.success-content h3 {
    color: #fff;
    font-size: 2rem;
    margin-bottom: 1rem;
}

.success-content p {
    color: rgba(255, 255, 255, 0.8);
    font-size: 1.1rem;
}

@keyframes fadeIn {
    from {
        opacity: 0;
    }
    to {
        opacity: 1;
    }
}
`;

// Add the CSS to the document
const style = document.createElement('style');
style.textContent = successMessageCSS;
document.head.appendChild(style);

// Add CSS for feature grid in modals
const modalFeatureCSS = `
.feature-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 1.5rem;
    margin: 2rem 0;
}

.feature-item {
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 10px;
    padding: 1.5rem;
    transition: all 0.3s ease;
}

.feature-item:hover {
    background: rgba(102, 126, 234, 0.1);
    border-color: rgba(102, 126, 234, 0.3);
    transform: translateY(-3px);
}

.feature-item i {
    font-size: 2rem;
    color: #667eea;
    margin-bottom: 1rem;
}

.feature-item h4 {
    color: #fff;
    font-size: 1.1rem;
    margin-bottom: 0.5rem;
    font-weight: 600;
}

.feature-item p {
    color: rgba(255, 255, 255, 0.8);
    font-size: 0.9rem;
    line-height: 1.5;
}

.solution-metrics {
    background: rgba(76, 175, 80, 0.1);
    border: 1px solid rgba(76, 175, 80, 0.3);
    border-radius: 10px;
    padding: 1.5rem;
    margin-top: 2rem;
}

.solution-metrics h4 {
    color: #4CAF50;
    margin-bottom: 1rem;
    font-size: 1.2rem;
}

.solution-metrics ul {
    list-style: none;
    padding: 0;
}

.solution-metrics li {
    color: rgba(255, 255, 255, 0.9);
    margin-bottom: 0.5rem;
    position: relative;
    padding-left: 1.5rem;
}

.solution-metrics li::before {
    content: '✓';
    position: absolute;
    left: 0;
    color: #4CAF50;
    font-weight: bold;
}
`;

// Add modal feature CSS
const modalStyle = document.createElement('style');
modalStyle.textContent = modalFeatureCSS;
document.head.appendChild(modalStyle);
