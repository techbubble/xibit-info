// ============================================
// CONFIG LOADER
// ============================================
let config = null;

async function loadConfig() {
    try {
        const response = await fetch('config.json');
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        config = await response.json();
        return config;
    } catch (error) {
        console.error('Error loading config:', error);
        // Fallback if config fails to load
        return null;
    }
}

// ============================================
// CONTENT POPULATION
// ============================================
function populateContent() {
    if (!config) return;
    
    // Hero Section
    document.getElementById('heroHeadline').textContent = config.hero.headline;
    document.getElementById('heroSubheadline').textContent = config.hero.subheadline;
    document.getElementById('ctaMainText').textContent = config.hero.ctaText;
    document.getElementById('ctaSubText').textContent = config.hero.ctaSubtext;
    document.getElementById('heroCTA').href = config.links.deck;
    
    // Section Headers
    document.getElementById('coreResourcesTitle').textContent = config.sections.coreResources.title;
    document.getElementById('coreResourcesDescription').textContent = config.sections.coreResources.description;
 //   document.getElementById('exploreTitle').textContent = config.sections.explore.title;
 //   document.getElementById('exploreDescription').textContent = config.sections.explore.description;
    document.getElementById('podcastTitle').textContent = config.sections.podcast.title;
    document.getElementById('podcastDescription').textContent = config.sections.podcast.description;
    document.getElementById('actionTitle').textContent = config.sections.action.title;
    document.getElementById('actionDescription').textContent = config.sections.action.description;
    
    // Links
//    document.getElementById('linkOnePager').href = config.links.onePager;
//    document.getElementById('linkDemoVideo').href = config.links.demoVideo;
    document.getElementById('linkWebsite').href = config.links.website;
    document.getElementById('linkArtistIQ').href = config.links.artistIQ;
  //  document.getElementById('linkArtsyReport').href = config.links.artsyReport;
    document.getElementById('linkGoogleForm').href = config.links.googleForm;
    
    // Podcast Audio
    const podcastAudio = document.getElementById('podcastAudio');
    const audioSource = podcastAudio.querySelector('source');
    audioSource.src = config.links.podcast;
    podcastAudio.load();
    
    // Contact
  //  document.getElementById('contactEmail').href = `mailto:${config.contact.email}`;
  //  document.getElementById('contactEmailText').textContent = config.contact.email;
  //  document.getElementById('contactTwitter').href = config.contact.twitter;
  //  document.getElementById('contactLinkedIn').href = config.contact.linkedin;
}

// ============================================
// AUDIO PLAYER
// ============================================
function initAudioPlayer() {
    const audio = document.getElementById('podcastAudio');
    const playButton = document.getElementById('playButton');
    const progressBar = document.querySelector('.progress-bar');
    const progressFill = document.getElementById('progressFill');
    const currentTimeEl = document.getElementById('currentTime');
    const durationEl = document.getElementById('duration');
    const volumeButton = document.getElementById('volumeButton');
    const volumeSlider = document.getElementById('volumeSlider');
    
    if (!audio) return;
    
    // Play/Pause
    playButton.addEventListener('click', () => {
        if (audio.paused) {
            audio.play();
        } else {
            audio.pause();
        }
    });
    
    // Update play button icon
    audio.addEventListener('play', () => {
        const icon = playButton.querySelector('i');
        icon.setAttribute('data-feather', 'pause');
        feather.replace();
    });
    
    audio.addEventListener('pause', () => {
        const icon = playButton.querySelector('i');
        icon.setAttribute('data-feather', 'play');
        feather.replace();
    });
    
    // Update progress bar
    audio.addEventListener('timeupdate', () => {
        const progress = (audio.currentTime / audio.duration) * 100;
        progressFill.style.width = `${progress}%`;
        currentTimeEl.textContent = formatTime(audio.currentTime);
    });
    
    // Update duration when loaded
    audio.addEventListener('loadedmetadata', () => {
        durationEl.textContent = formatTime(audio.duration);
    });
    
    // Seek functionality
    progressBar.addEventListener('click', (e) => {
        const rect = progressBar.getBoundingClientRect();
        const percent = (e.clientX - rect.left) / rect.width;
        audio.currentTime = percent * audio.duration;
    });
    
    // Volume controls
    volumeSlider.addEventListener('input', (e) => {
        const volume = e.target.value / 100;
        audio.volume = volume;
        updateVolumeIcon(volume);
    });
    
    volumeButton.addEventListener('click', () => {
        if (audio.volume > 0) {
            audio.dataset.previousVolume = audio.volume;
            audio.volume = 0;
            volumeSlider.value = 0;
            updateVolumeIcon(0);
        } else {
            const previousVolume = parseFloat(audio.dataset.previousVolume) || 1;
            audio.volume = previousVolume;
            volumeSlider.value = previousVolume * 100;
            updateVolumeIcon(previousVolume);
        }
    });
    
    function updateVolumeIcon(volume) {
        const icon = volumeButton.querySelector('i');
        if (volume === 0) {
            icon.setAttribute('data-feather', 'volume-x');
        } else if (volume < 0.5) {
            icon.setAttribute('data-feather', 'volume-1');
        } else {
            icon.setAttribute('data-feather', 'volume-2');
        }
        feather.replace();
    }
}

function formatTime(seconds) {
    if (isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
}

// ============================================
// SMOOTH SCROLL
// ============================================
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// ============================================
// INTERSECTION OBSERVER FOR ANIMATIONS
// ============================================
function initScrollAnimations() {
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        },
        {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        }
    );
    
    // Observe all sections
    document.querySelectorAll('.section').forEach((section) => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });
}

// ============================================
// LOADING STATE
// ============================================
function hideLoadingScreen() {
    const loadingScreen = document.getElementById('loading');
    setTimeout(() => {
        loadingScreen.classList.add('hidden');
    }, 500);
}

// ============================================
// INITIALIZATION
// ============================================
async function init() {
    // Load config
    await loadConfig();
    
    // Populate content
    populateContent();
    
    // Initialize Feather icons
    feather.replace();
    
    // Initialize interactive elements
    initAudioPlayer();
    initSmoothScroll();
    initScrollAnimations();
    
    // Hide loading screen
    hideLoadingScreen();
}

// Run when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// ============================================
// ERROR HANDLING
// ============================================
window.addEventListener('error', (e) => {
    console.error('Global error:', e.error);
});

// Handle fetch errors gracefully
window.addEventListener('unhandledrejection', (e) => {
    console.error('Unhandled promise rejection:', e.reason);
});
