// --- Mobile Menu Toggle ---
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    const icon = hamburger.querySelector('i');
    if (navLinks.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
    } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
});

document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        hamburger.querySelector('i').classList.remove('fa-times');
        hamburger.querySelector('i').classList.add('fa-bars');
    });
});

// --- Navbar Scroll Effect ---
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// --- Typing Effect in Hero Section ---
const typedTextSpan = document.querySelector(".typed-text");
const cursorSpan = document.querySelector(".cursor");

const textArray = ["Java Backend Developer", "Spring Boot Architect", "API Designer"];
const typingDelay = 100;
const erasingDelay = 50;
const newTextDelay = 2000;
let textArrayIndex = 0;
let charIndex = 0;

function type() {
    if (charIndex < textArray[textArrayIndex].length) {
        if(!cursorSpan.classList.contains("typing")) cursorSpan.classList.add("typing");
        typedTextSpan.textContent += textArray[textArrayIndex].charAt(charIndex);
        charIndex++;
        setTimeout(type, typingDelay);
    } else {
        cursorSpan.classList.remove("typing");
        setTimeout(erase, newTextDelay);
    }
}

function erase() {
    if (charIndex > 0) {
        if(!cursorSpan.classList.contains("typing")) cursorSpan.classList.add("typing");
        typedTextSpan.textContent = textArray[textArrayIndex].substring(0, charIndex-1);
        charIndex--;
        setTimeout(erase, erasingDelay);
    } else {
        cursorSpan.classList.remove("typing");
        textArrayIndex++;
        if(textArrayIndex >= textArray.length) textArrayIndex = 0;
        setTimeout(type, typingDelay + 500);
    }
}

document.addEventListener("DOMContentLoaded", function() {
    if(textArray.length) setTimeout(type, newTextDelay + 250);
});

// --- Scroll Reveal Animation ---
function reveal() {
    var reveals = document.querySelectorAll(".reveal");

    for (var i = 0; i < reveals.length; i++) {
        var windowHeight = window.innerHeight;
        var elementTop = reveals[i].getBoundingClientRect().top;
        var elementVisible = 50; // trigger a bit earlier

        if (elementTop < windowHeight - elementVisible) {
            reveals[i].classList.add("active");
        }
    }
}

window.addEventListener("scroll", reveal);
reveal(); // Trigger once on load

// --- Magnetic Elements Effect ---
// This creates a subtle pull effect towards the cursor for buttons and cards
const magneticElements = document.querySelectorAll('.magnetic');

magneticElements.forEach(elem => {
    elem.addEventListener('mousemove', function(e) {
        const position = elem.getBoundingClientRect();
        const x = e.clientX - position.left - position.width / 2;
        const y = e.clientY - position.top - position.height / 2;
        
        // The pull strength (smaller is stronger)
        const pull = 10;
        
        elem.style.transform = `translate(${x / pull}px, ${y / pull}px)`;
    });

    elem.addEventListener('mouseout', function() {
        elem.style.transform = `translate(0px, 0px)`;
    });
});

// --- Terminal Logic ---
const terminalBtn = document.getElementById('terminal-toggle');
const terminalModal = document.getElementById('terminal-modal');
const closeTerminalBtn = document.getElementById('close-terminal');
const terminalInput = document.getElementById('terminal-input');
const terminalOutput = document.getElementById('terminal-output');

terminalBtn.addEventListener('click', () => {
    terminalModal.classList.add('active');
    setTimeout(() => terminalInput.focus(), 300);
});

closeTerminalBtn.addEventListener('click', () => {
    terminalModal.classList.remove('active');
});

// Close modal when clicking outside the window
terminalModal.addEventListener('click', (e) => {
    if (e.target === terminalModal) {
        terminalModal.classList.remove('active');
    }
});

const terminalCommands = {
    help: "Available commands: <br> - <b>whoami</b>: print user information<br> - <b>skills</b>: list technical skills<br> - <b>projects</b>: list featured projects<br> - <b>clear</b>: clear terminal output<br> - <b>exit</b>: close the terminal",
    whoami: "Abhiraj Singh Chouhan - Java Backend Developer.",
    skills: "Java, Spring Boot, JDBC, Hibernate, REST API, MySQL, PostgreSQL, Git, JUnit, DSA.",
    projects: "1. Bank Management System (Java/JDBC)<br>2. URL Shortener API (Spring Boot)",
};

terminalInput.addEventListener('keydown', function(e) {
    if (e.key === 'Enter') {
        const command = this.value.trim().toLowerCase();
        
        // Echo the command
        const echoLine = document.createElement('div');
        echoLine.className = 'terminal-line';
        echoLine.innerHTML = `<span style="color: var(--secondary-color);">abhiraj@portfolio</span>:<span style="color: var(--primary-color);">~</span>$ ${command}`;
        terminalOutput.appendChild(echoLine);
        
        // Process command
        if (command === 'clear') {
            terminalOutput.innerHTML = '';
        } else if (command === 'exit') {
            terminalModal.classList.remove('active');
            terminalOutput.innerHTML = '';
        } else if (command !== '') {
            const responseLine = document.createElement('div');
            responseLine.className = 'terminal-line';
            responseLine.style.color = "var(--text-muted)";
            
            if (terminalCommands[command]) {
                responseLine.innerHTML = terminalCommands[command];
            } else {
                responseLine.innerHTML = `bash: ${command}: command not found`;
            }
            terminalOutput.appendChild(responseLine);
        }
        
        this.value = '';
        // Scroll to bottom
        terminalOutput.parentElement.scrollTop = terminalOutput.parentElement.scrollHeight;
    }
});

// --- Contact Form API Call ---
const contactForm = document.querySelector('.contact-form');
const submitBtn = document.getElementById('contact-submit-btn');
const apiResponse = document.getElementById('api-response');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Loading state
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = 'Executing API Request...';
        submitBtn.style.pointerEvents = 'none';
        
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;

        fetch('http://localhost:8080/api/contact', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ name, email, message })
        })
        .then(res => {
            if(!res.ok) throw new Error("API Error");
            return res.json();
        })
        .then(data => {
            // Success state
            submitBtn.innerHTML = originalText;
            submitBtn.style.pointerEvents = 'auto';
            
            // Clear form
            document.getElementById('name').value = '';
            document.getElementById('email').value = '';
            document.getElementById('message').value = '';
            
            // Show JSON response
            apiResponse.innerHTML = `<span class="keyword">const</span> <span class="variable">response</span> = {<br>
            &nbsp;&nbsp;<span class="string">"status"</span>: <span class="method" style="color: var(--secondary-color);">200</span>,<br>
            &nbsp;&nbsp;<span class="string">"message"</span>: <span class="string">"${data.message || 'Message sent successfully.'}"</span><br>
            };`;
            apiResponse.style.display = 'block';
            
            setTimeout(() => {
                apiResponse.style.display = 'none';
            }, 5000);
        })
        .catch(err => {
            submitBtn.innerHTML = originalText;
            submitBtn.style.pointerEvents = 'auto';
            
            apiResponse.innerHTML = `<span class="keyword">const</span> <span class="variable">response</span> = {<br>
            &nbsp;&nbsp;<span class="string">"status"</span>: <span class="method" style="color: #ff5f56;">500</span>,<br>
            &nbsp;&nbsp;<span class="string">"error"</span>: <span class="string">"Failed to send message. Is the backend running?"</span><br>
            };`;
            apiResponse.style.display = 'block';
            
            setTimeout(() => {
                apiResponse.style.display = 'none';
            }, 5000);
        });
    });
}

// --- Project Tabs Interaction ---
const projectCards = document.querySelectorAll('.project-card');

projectCards.forEach(card => {
    const tabs = card.querySelectorAll('.tab');
    
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
        });
    });
});

// =========================================
// LeetCode Contribution Heatmap
// =========================================
(async function renderLCHeatmap() {
    const LEET_USER = 'abhirajsinghchouhan';
    const heatmapEl = document.getElementById('lc-heatmap');
    const monthEl   = document.getElementById('lc-month-labels');
    if (!heatmapEl || !monthEl) return;

    // GitHub-style green color scale
    const COLORS = ['#161b22', '#0e4429', '#006d32', '#26a641', '#39d353'];

    function getColor(count) {
        if (!count || count === 0) return COLORS[0];
        if (count <= 2)  return COLORS[1];
        if (count <= 5)  return COLORS[2];
        if (count <= 9)  return COLORS[3];
        return COLORS[4];
    }

    // Return UTC midnight timestamp (seconds) for a given UTC y/m/d
    function utcTs(year, month, day) {
        return Date.UTC(year, month, day) / 1000;
    }

    function buildGrid(submissionMap) {
        heatmapEl.innerHTML = '';
        monthEl.innerHTML   = '';

        // Work entirely in UTC
        const nowUtc = new Date();
        // Today at UTC midnight
        const todayTs = Date.UTC(nowUtc.getUTCFullYear(), nowUtc.getUTCMonth(), nowUtc.getUTCDate()) / 1000;

        // Start 52 weeks back, aligned to Sunday
        // Find this week's Sunday in UTC
        const todayDow = new Date(todayTs * 1000).getUTCDay(); // 0=Sun
        const thisSundayTs = todayTs - todayDow * 86400;
        const startTs = thisSundayTs - 52 * 7 * 86400;

        const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

        let currentMonth = -1;
        const monthSpans = [];

        for (let week = 0; week < 53; week++) {
            for (let day = 0; day < 7; day++) {
                const cellTs = startTs + (week * 7 + day) * 86400;
                const cellDate = new Date(cellTs * 1000);
                const isFuture = cellTs > todayTs;

                if (isFuture) {
                    const empty = document.createElement('div');
                    empty.className = 'heatmap-cell';
                    empty.style.background = 'transparent';
                    empty.style.cursor = 'default';
                    heatmapEl.appendChild(empty);
                    continue;
                }

                const count = submissionMap[String(cellTs)] || submissionMap[cellTs] || 0;

                const cell = document.createElement('div');
                cell.className = 'heatmap-cell';
                cell.style.background = getColor(count);

                const dateStr = cellDate.toLocaleDateString('en-US', {
                    month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC'
                });
                cell.setAttribute('data-tip',
                    count > 0
                        ? `${count} submission${count > 1 ? 's' : ''} on ${dateStr}`
                        : `No submissions on ${dateStr}`
                );
                heatmapEl.appendChild(cell);

                // Month label tracking
                const m = cellDate.getUTCMonth();
                if (m !== currentMonth) {
                    currentMonth = m;
                    monthSpans.push({ label: MONTHS[m], col: week });
                }
            }
        }

        // Render month labels row (53 columns)
        const weekMonthMap = {};
        monthSpans.forEach(m => weekMonthMap[m.col] = m.label);
        for (let w = 0; w < 53; w++) {
            const span = document.createElement('span');
            span.className = 'heatmap-month-label';
            span.style.width = '16px';
            span.textContent = weekMonthMap[w] || '';
            monthEl.appendChild(span);
        }
    }

    // Fetch from alfa-leetcode-api proxy
    try {
        const res = await fetch(`https://alfa-leetcode-api.onrender.com/${LEET_USER}/calendar`);
        if (!res.ok) throw new Error('API error ' + res.status);
        const data = await res.json();
        const raw = data.submissionCalendar ? JSON.parse(data.submissionCalendar) : {};
        console.log('LeetCode heatmap data loaded:', Object.keys(raw).length, 'days');
        buildGrid(raw);
    } catch (e) {
        console.warn('LeetCode heatmap fetch failed:', e);
        buildGrid({});
    }
})();

