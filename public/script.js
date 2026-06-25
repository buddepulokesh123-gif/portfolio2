// script.js – Portfolio Pro Frontend JavaScript
// Handles: nav, scroll, skill bars, experience, projects CRUD, contact form

// ═══════════════════════════════════════════
// NAVIGATION
// ═══════════════════════════════════════════

const siteHeader = document.getElementById('siteHeader');
const hamburger  = document.getElementById('hamburger');
const navMenu    = document.getElementById('navMenu');

// Sticky header shadow on scroll
window.addEventListener('scroll', () => {
    siteHeader.classList.toggle('scrolled', window.scrollY > 40);
    highlightActiveNav();
    animateSkillBarsOnScroll();
});

// Mobile hamburger toggle
hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('open');
});

// Close mobile menu on link click
document.querySelectorAll('.nav-item').forEach(link => {
    link.addEventListener('click', () => navMenu.classList.remove('open'));
});

// Highlight active nav link based on scroll position
function highlightActiveNav() {
    const sections = document.querySelectorAll('section[id]');
    const links    = document.querySelectorAll('.nav-item');
    let current    = '';

    sections.forEach(sec => {
        if (window.scrollY >= sec.offsetTop - 100) {
            current = sec.getAttribute('id');
        }
    });

    links.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === '#' + current);
    });
}


// ═══════════════════════════════════════════
// SKILL BARS – animate when scrolled into view
// ═══════════════════════════════════════════

let skillBarsAnimated = false;

function animateSkillBarsOnScroll() {
    if (skillBarsAnimated) return;

    const skillsSection = document.getElementById('skills');
    if (!skillsSection) return;

    const rect = skillsSection.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
        document.querySelectorAll('.sb-fill').forEach(bar => {
            const target = bar.getAttribute('data-w');
            bar.style.width = target + '%';
        });
        skillBarsAnimated = true;
    }
}


// ═══════════════════════════════════════════
// EXPERIENCE – load from API
// ═══════════════════════════════════════════

async function loadExperience() {
    const container = document.getElementById('experienceList');
    try {
        const res    = await fetch('/api/experience');
        const result = await res.json();

        if (!result.success || !result.data.length) {
            container.innerHTML = '<p class="loading-msg">No experience entries found.</p>';
            return;
        }

        container.innerHTML = result.data.map(exp => `
            <div class="tl-item">
                <div class="tl-dot"></div>
                <div class="tl-card">
                    <div class="tl-meta">
                        <span class="tl-company">${escHtml(exp.company)}</span>
                        <span class="tl-duration">${escHtml(exp.duration)}</span>
                    </div>
                    <div class="tl-role">${escHtml(exp.role)}</div>
                    <p class="tl-desc">${escHtml(exp.description)}</p>
                </div>
            </div>
        `).join('');

    } catch (err) {
        container.innerHTML = '<p class="loading-msg" style="color:#f87171;">Could not load experience. Is the server running?</p>';
    }
}


// ═══════════════════════════════════════════
// PROJECTS – load, filter, add, edit, delete
// ═══════════════════════════════════════════

let currentCategory = 'All';
let allProjects     = [];

// Load projects from API
async function loadProjects(category = 'All') {
    const grid = document.getElementById('projectsGrid');
    grid.innerHTML = '<p class="loading-msg">Loading projects…</p>';

    try {
        const url = category === 'All'
            ? '/api/projects'
            : `/api/projects?category=${encodeURIComponent(category)}`;

        const res    = await fetch(url);
        const result = await res.json();

        if (!result.success || !result.data.length) {
            grid.innerHTML = '<p class="loading-msg">No projects found.</p>';
            return;
        }

        allProjects    = result.data;
        grid.innerHTML = result.data.map(p => buildProjectCard(p)).join('');

    } catch (err) {
        grid.innerHTML = '<p class="loading-msg" style="color:#f87171;">Could not load projects. Is the server running?</p>';
    }
}

// Build a project card HTML string
function buildProjectCard(p) {
    // Status badge class
    const statusClass = p.status === 'Completed' ? 'status-completed'
                      : p.status === 'In Progress' ? 'status-progress'
                      : 'status-hold';

    // Tech tags
    const techTags = p.technology.split(',')
        .map(t => `<span class="tech-tag">${escHtml(t.trim())}</span>`)
        .join('');

    // Live / GitHub links (only show if URL exists)
    let linkHtml = '';
    if (p.live_url)   linkHtml += `<a href="${escHtml(p.live_url)}" target="_blank" class="proj-link">🔗 Live Demo</a>`;
    if (p.github_url) linkHtml += `<a href="${escHtml(p.github_url)}" target="_blank" class="proj-link">🐙 GitHub</a>`;

    return `
        <div class="proj-card" data-id="${p.id}">
            <div class="proj-top">
                <span class="proj-cat-badge">${escHtml(p.category)}</span>
                <span class="proj-status ${statusClass}">${escHtml(p.status)}</span>
            </div>
            <h3 class="proj-title">${escHtml(p.title)}</h3>
            <p class="proj-desc">${escHtml(p.description)}</p>
            <div class="proj-tech">${techTags}</div>
            ${linkHtml ? `<div class="proj-links">${linkHtml}</div>` : ''}
            <div class="proj-actions">
                <button class="btn-sm-edit" onclick="openEditProject(${p.id})">✏ Edit</button>
                <button class="btn-sm-danger" onclick="deleteProject(${p.id})">🗑 Delete</button>
            </div>
        </div>
    `;
}

// Category filter buttons
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentCategory = btn.getAttribute('data-cat');
        loadProjects(currentCategory);
    });
});

// ── Project Form (Add / Edit) ──────────────

const pfWrapper  = document.getElementById('pfWrapper');
const pfTitle    = document.getElementById('pfTitle');
const pfSubmit   = document.getElementById('pfSubmit');
const pfMsg      = document.getElementById('pfMsg');
const projectForm = document.getElementById('projectForm');
const toggleFormBtn = document.getElementById('toggleFormBtn');

// Show empty Add form
toggleFormBtn.addEventListener('click', () => {
    resetProjectForm();
    pfWrapper.style.display = 'block';
    pfWrapper.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});

// Close / Cancel
document.getElementById('pfClose').addEventListener('click', closeProjectForm);
document.getElementById('pfCancel').addEventListener('click', closeProjectForm);

function closeProjectForm() {
    pfWrapper.style.display = 'none';
    resetProjectForm();
}

function resetProjectForm() {
    projectForm.reset();
    document.getElementById('pid').value = '';
    pfTitle.textContent  = 'Add New Project';
    pfSubmit.textContent = 'Add Project';
    pfMsg.textContent    = '';
    pfMsg.className      = 'form-msg';
}

// Submit (Add or Update)
projectForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const id         = document.getElementById('pid').value;
    const isEdit     = id !== '';
    const payload    = {
        title:       document.getElementById('pTitle').value.trim(),
        description: document.getElementById('pDesc').value.trim(),
        technology:  document.getElementById('pTech').value.trim(),
        category:    document.getElementById('pCat').value,
        live_url:    document.getElementById('pLive').value.trim(),
        github_url:  document.getElementById('pGit').value.trim(),
        status:      document.getElementById('pStatus').value,
    };

    const url    = isEdit ? `/api/projects/${id}` : '/api/projects';
    const method = isEdit ? 'PUT' : 'POST';

    pfSubmit.textContent = isEdit ? 'Saving…' : 'Adding…';
    pfSubmit.disabled    = true;

    try {
        const res    = await fetch(url, {
            method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });
        const result = await res.json();

        if (result.success) {
            showMsg(pfMsg, result.message, 'success');
            loadProjects(currentCategory);
            setTimeout(closeProjectForm, 1600);
        } else {
            showMsg(pfMsg, result.message || 'Something went wrong.', 'error');
        }
    } catch (err) {
        showMsg(pfMsg, 'Server error. Make sure the server is running.', 'error');
    } finally {
        pfSubmit.disabled    = false;
        pfSubmit.textContent = isEdit ? 'Save Changes' : 'Add Project';
    }
});

// Pre-fill form for editing
async function openEditProject(id) {
    try {
        const res    = await fetch(`/api/projects/${id}`);
        const result = await res.json();
        if (!result.success) return alert('Could not fetch project.');

        const p = result.data;
        document.getElementById('pid').value    = p.id;
        document.getElementById('pTitle').value = p.title;
        document.getElementById('pDesc').value  = p.description;
        document.getElementById('pTech').value  = p.technology;
        document.getElementById('pLive').value  = p.live_url  || '';
        document.getElementById('pGit').value   = p.github_url || '';

        // Set select values
        setSelect('pCat',    p.category);
        setSelect('pStatus', p.status);

        pfTitle.textContent  = 'Edit Project';
        pfSubmit.textContent = 'Save Changes';
        pfMsg.textContent    = '';

        pfWrapper.style.display = 'block';
        pfWrapper.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

    } catch (err) {
        alert('Error loading project for editing.');
    }
}

// Delete a project
async function deleteProject(id) {
    if (!confirm('Delete this project? This cannot be undone.')) return;

    try {
        const res    = await fetch(`/api/projects/${id}`, { method: 'DELETE' });
        const result = await res.json();

        if (result.success) {
            // Remove card from DOM instantly (no re-fetch needed)
            const card = document.querySelector(`.proj-card[data-id="${id}"]`);
            if (card) card.remove();
        } else {
            alert('Could not delete: ' + result.message);
        }
    } catch (err) {
        alert('Server error. Could not delete project.');
    }
}


// ═══════════════════════════════════════════
// CONTACT FORM
// ═══════════════════════════════════════════

document.getElementById('contactForm').addEventListener('submit', async (e) => {
    e.preventDefault();

    const cfMsg    = document.getElementById('cfMsg');
    const cfSubmit = document.getElementById('cfSubmit');

    const payload = {
        name:    document.getElementById('cfName').value.trim(),
        email:   document.getElementById('cfEmail').value.trim(),
        subject: document.getElementById('cfSubject').value.trim(),
        message: document.getElementById('cfMessage').value.trim(),
    };

    cfSubmit.textContent = 'Sending…';
    cfSubmit.disabled    = true;

    try {
        const res    = await fetch('/api/contact', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });
        const result = await res.json();

        if (result.success) {
            showMsg(cfMsg, '✅ ' + result.message, 'success');
            document.getElementById('contactForm').reset();
        } else {
            showMsg(cfMsg, result.message || 'Failed to send.', 'error');
        }
    } catch (err) {
        showMsg(cfMsg, 'Server error. Please try again later.', 'error');
    } finally {
        cfSubmit.disabled    = false;
        cfSubmit.textContent = 'Send Message →';
    }
});


// ═══════════════════════════════════════════
// HELPERS
// ═══════════════════════════════════════════

// Show status message inside a <p> element
function showMsg(el, text, type) {
    el.textContent = text;
    el.className   = 'form-msg ' + type;
}

// Set a <select> value safely
function setSelect(id, value) {
    const sel = document.getElementById(id);
    for (let opt of sel.options) {
        if (opt.value === value) { opt.selected = true; break; }
    }
}

// Prevent XSS by escaping HTML special characters
function escHtml(str) {
    return String(str || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}


// ═══════════════════════════════════════════
// INIT – run on page load
// ═══════════════════════════════════════════
document.addEventListener('DOMContentLoaded', () => {
    loadExperience();
    loadProjects();
    highlightActiveNav();
    animateSkillBarsOnScroll(); // in case skills section is already in view
});
