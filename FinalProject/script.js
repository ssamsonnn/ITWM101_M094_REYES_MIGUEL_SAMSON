/* =====================================================
   MENU ICON TOGGLE (2 BARS TO X)
===================================================== */

const menuIcon = document.getElementById('menuIcon');

/* =====================================================
   CUSTOM CURSOR
===================================================== */

const cursor = document.createElement("div");
cursor.className = "custom-cursor";
document.body.appendChild(cursor);

document.addEventListener("mousemove", (e) => {
  cursor.style.left = e.clientX + "px";
  cursor.style.top = e.clientY + "px";
});

document.addEventListener("mouseenter", () => (cursor.style.opacity = "1"));
document.addEventListener("mouseleave", () => (cursor.style.opacity = "0"));

/* HOVER ELEMENTS = OPEN HAND */
document.querySelectorAll("a, button, [role='button'], .logo, .menu-icon, #studioLink, [onclick]").forEach(el => {
  el.addEventListener("mouseenter", () => cursor.classList.add("cursor-hover"));
  el.addEventListener("mouseleave", () => cursor.classList.remove("cursor-hover"));
});

/* =====================================================
   POISON.STUDIO SEQUENTIAL PANEL TRANSITION
===================================================== */

const leftPanel = document.querySelector('.left-panel');
const rightPanel = document.querySelector('.right-panel');
const logo = document.getElementById('logoReload');
const studioLink = document.getElementById('studioLink');

function triggerPageTransition(e, targetUrl) {
  e.preventDefault();
 
  if (document.body.classList.contains('transitioning')) return;
 
  document.body.classList.add('transitioning');
 
  leftPanel.classList.add('animate');
  rightPanel.classList.add('animate');
 
  setTimeout(() => {
    sessionStorage.setItem('showTransition', 'true');
    window.location.href = targetUrl;
  }, 1300);
}

logo.addEventListener('click', (e) => triggerPageTransition(e, 'index.html'));

if (studioLink) {
  studioLink.addEventListener('click', (e) => triggerPageTransition(e, 'studio.html'));
}

window.addEventListener('load', () => {
  const shouldAnimate = sessionStorage.getItem('showTransition');
  
  if (shouldAnimate === 'true') {
    sessionStorage.removeItem('showTransition');
    
    const container = document.querySelector('.container');
    container.style.opacity = '0';
    
    leftPanel.style.transform = 'translateY(0)';
    rightPanel.style.transform = 'translateY(0)';
    
    setTimeout(() => {
      leftPanel.style.transition = 'transform 0.8s cubic-bezier(0.76, 0, 0.24, 1)';
      rightPanel.style.transition = 'transform 0.8s cubic-bezier(0.76, 0, 0.24, 1) 0.15s';
      leftPanel.style.transform = 'translateY(100%)';
      rightPanel.style.transform = 'translateY(100%)';
      
      setTimeout(() => {
        container.style.transition = 'opacity 0.8s ease';
        container.style.opacity = '1';
      }, 400);
    }, 300);
  }
});

/* =====================================================
   RIGHT PANEL OPEN/CLOSE
===================================================== */

const sidePanel = document.getElementById('sidePanel');
const overlay = document.getElementById('overlay');

function openPanel() {
  menuIcon.classList.add('active');
  sidePanel.classList.add('open');
  overlay.style.opacity = '1';
  overlay.style.pointerEvents = 'auto';
  menuIcon.setAttribute('aria-expanded', 'true');
}

function closePanel() {
  menuIcon.classList.remove('active');
  sidePanel.classList.remove('open');
  overlay.style.opacity = '0';
  overlay.style.pointerEvents = 'none';
  menuIcon.setAttribute('aria-expanded', 'false');
}

menuIcon.addEventListener('click', () => {
  if (sidePanel.classList.contains('open')) {
    closePanel();
  } else {
    openPanel();
  }
});

sidePanel.addEventListener('click', (e) => {
  e.stopPropagation();
});

/* =====================================================
   SCROLL ANIMATION FOR STUDIO PAGE TITLE
===================================================== */

if (document.querySelector('.studio-page')) {
  const slideWords = document.querySelectorAll('.slide-word');
  
  let lastScrollY = window.scrollY;
  
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const scrollDelta = scrollY - lastScrollY;
    
    slideWords.forEach((word) => {
      if (word.classList.contains('slide-right')) {
        const currentTransform = parseFloat(word.style.transform.replace('translateX(', '').replace('px)', '') || 0);
        const newTransform = currentTransform + (scrollDelta * 0.15);
        word.style.transform = `translateX(${newTransform}px)`;
      } else if (word.classList.contains('slide-left')) {
        const currentTransform = parseFloat(word.style.transform.replace('translateX(', '').replace('px)', '') || 0);
        const newTransform = currentTransform - (scrollDelta * 0.15);
        word.style.transform = `translateX(${newTransform}px)`;
      }
    });
    
    lastScrollY = scrollY;
    
    const sections = document.querySelectorAll('.section-block');
    sections.forEach((section) => {
      const rect = section.getBoundingClientRect();
      const sectionTop = rect.top;
      const sectionHeight = rect.height;
      
      if (sectionTop < 200) {
        const opacity = Math.max(0.3, Math.min(1, (sectionTop + sectionHeight) / (sectionHeight + 200)));
        section.style.opacity = opacity;
      } else {
        section.style.opacity = 1;
      }
    });
  });

  // Scrolling word window effect
  const wordScrollContent = document.querySelector('.word-scroll-content');
  const scrollWordItems = document.querySelectorAll('.scroll-word-item');
  const weirdSection = document.querySelector('.weird-section');
  
  if (wordScrollContent && scrollWordItems.length > 0 && weirdSection) {
    window.addEventListener('scroll', () => {
      const weirdRect = weirdSection.getBoundingClientRect();
      const weirdTop = weirdRect.top;
      const weirdHeight = weirdRect.height;
      const windowHeight = window.innerHeight;
      
      const scrollProgress = (windowHeight / 2 - weirdTop) / weirdHeight;
      const clampedProgress = Math.max(0, Math.min(1, scrollProgress));
      
      const totalHeight = scrollWordItems.length * 90;
      const translateY = -clampedProgress * (totalHeight - 90);
      wordScrollContent.style.transform = `translateY(${translateY}px)`;
      
      scrollWordItems.forEach((word, index) => {
        const wordPosition = index / (scrollWordItems.length - 1);
        const distance = Math.abs(clampedProgress - wordPosition);
        
        if (distance < 0.06) {
          word.classList.add('active');
        } else {
          word.classList.remove('active');
        }
      });
    });
  }
}

/* =====================================================
   3D STATUE FOLLOW CURSOR (BLACK SECTION)
===================================================== */

const layer1 = document.getElementById('layer1');
const layer2 = document.getElementById('layer2');
const layer3 = document.getElementById('layer3');

if (layer1 && layer2 && layer3) {
  document.addEventListener('mousemove', (e) => {
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight / 2;

    const dx = (e.clientX - cx) / cx;
    const dy = (e.clientY - cy) / cy;

    layer1.style.transform = `translate(calc(-50% + ${dx*10}px), calc(-50% + ${dy*10}px))`;
    layer2.style.transform = `translate(calc(-50% + ${dx*20}px), calc(-50% + ${dy*20}px))`;
    layer3.style.transform = `translate(calc(-50% + ${dx*30}px), calc(-50% + ${dy*30}px))`;
  });
}

/* =====================================================
   3D STATUE FOLLOW CURSOR (WHITE SECTION)
===================================================== */

const whiteLayer1 = document.getElementById('whiteLayer1');
const whiteLayer2 = document.getElementById('whiteLayer2');
const whiteLayer3 = document.getElementById('whiteLayer3');

if (whiteLayer1 && whiteLayer2 && whiteLayer3) {
  document.addEventListener('mousemove', (e) => {
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight / 2;

    const dx = (e.clientX - cx) / cx;
    const dy = (e.clientY - cy) / cy;

    // Reversed stacking - head moves least, lower moves most
    whiteLayer1.style.transform = `translate(calc(-50% + ${dx*10}px), calc(-50% + ${dy*10}px))`;
    whiteLayer2.style.transform = `translate(calc(-50% + ${dx*20}px), calc(-50% + ${dy*20}px))`;
    whiteLayer3.style.transform = `translate(calc(-50% + ${dx*30}px), calc(-50% + ${dy*30}px))`;
  });
}

/* === toggle .on-white when .white-panel is in view === */
(function() {
  const white = document.querySelector('.white-panel');
  if (!white) return;

  function check() {
    const rect = white.getBoundingClientRect();
    // if any part of white panel is visible in viewport -> on-white
    const visible = rect.top < window.innerHeight && rect.bottom > 0;
    if (visible) document.body.classList.add('on-white');
    else document.body.classList.remove('on-white');
  }

  // initial
  check();

  // update on scroll & resize & load (covers most cases: wheel, trackpad, keyboard)
  window.addEventListener('scroll', check, { passive: true });
  window.addEventListener('resize', check);
  window.addEventListener('load', check);
})();

/* =====================================================
   WORK TEXT FADE-IN ON WHITE PANEL
===================================================== */

(function() {
  const workText = document.querySelector('.work-text-overlay');
  const whitePanel = document.querySelector('.white-panel');
  
  if (!workText || !whitePanel) return;

  function checkWorkText() {
    const rect = whitePanel.getBoundingClientRect();
    const windowHeight = window.innerHeight;
    
    // Trigger fade-in when white panel is about 30% visible from bottom
    if (rect.top < windowHeight * 0.7 && rect.bottom > 0) {
      workText.classList.add('visible');
    } else {
      workText.classList.remove('visible');
    }
  }

  // Initial check
  checkWorkText();

  // Update on scroll
  window.addEventListener('scroll', checkWorkText, { passive: true });
  window.addEventListener('resize', checkWorkText);
  window.addEventListener('load', checkWorkText);
})();

/* =====================================================
   3D STATUE FOLLOW CURSOR (SLIDE UP SECTION) - FIXED V16
===================================================== */

const slideLayer1 = document.getElementById('slideLayer1');
const slideLayer2 = document.getElementById('slideLayer2');
const slideLayer3 = document.getElementById('slideLayer3');

if (slideLayer1 && slideLayer2 && slideLayer3) {
  document.addEventListener('mousemove', (e) => {
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight / 2;

    const dx = (e.clientX - cx) / cx;
    const dy = (e.clientY - cy) / cy;

    // Back layer (head) moves least
    slideLayer1.style.transform = `translate(calc(-50% + ${dx*10}px), calc(-50% + ${dy*10}px))`;
    
    // Middle layer (flower) moves moderately - WITH margin offset
    slideLayer2.style.transform = `translate(calc(-50% + ${dx*20}px), calc(-50% + ${dy*20}px))`;
    slideLayer2.style.marginLeft = '15px'; // Keep the gap
    
    // Front layer (face) moves most - MOVED DOWN MORE TO -35%
    slideLayer3.style.transform = `translate(calc(-50% + ${dx*30}px), calc(-35% + ${dy*30}px))`;
    slideLayer3.style.marginLeft = '30px'; // Keep the gap
  });
}

/* =====================================================
   BUT NEVER ORDINARY TEXT FADE-IN ON SCROLL
===================================================== */

(function() {
  const statueText = document.querySelector('.statue-text-overlay');
  const statueSection = document.querySelector('.slide-up-statue-section');
  
  if (!statueText || !statueSection) return;

  function checkStatueText() {
    const rect = statueSection.getBoundingClientRect();
    const windowHeight = window.innerHeight;
    const sectionCenter = rect.top + (rect.height / 2);
    const screenCenter = windowHeight / 2;
    
    // Trigger fade-in only when section center is at screen center
    if (Math.abs(sectionCenter - screenCenter) < 100) {
      statueText.classList.add('visible');
    }
    // STAYS VISIBLE once triggered
  }

  // Initial check
  checkStatueText();

  // Update on scroll
  window.addEventListener('scroll', checkStatueText, { passive: true });
  window.addEventListener('resize', checkStatueText);
  window.addEventListener('load', checkStatueText);
})();

/* =====================================================
   EXPANDING VIDEO ON SCROLL - OPENING EFFECT
===================================================== */

(function() {
  const videoContainer = document.getElementById('expandingVideo');
  const videoSection = document.querySelector('.expanding-video-section');
  
  if (!videoContainer || !videoSection) return;

  function checkVideoExpansion() {
    const rect = videoSection.getBoundingClientRect();
    const windowHeight = window.innerHeight;
    const sectionTop = rect.top;
    
    // Check if video reached center (stop point)
    const reachedCenter = sectionTop <= windowHeight / 2 && sectionTop >= -rect.height / 2;
    
    if (reachedCenter) {
      // Calculate how far we've scrolled PAST the center
      const scrollPastCenter = (windowHeight / 2 - sectionTop) / windowHeight;
      const scrollProgress = Math.max(0, Math.min(1, scrollPastCenter));
      
      // Only start opening AFTER reaching center
      const startHeight = 100;
      const endHeight = Math.min(window.innerHeight * 0.8, 800);
      
      const currentHeight = startHeight + (endHeight - startHeight) * scrollProgress;
      videoContainer.style.height = `${currentHeight}px`;
    } else if (sectionTop > windowHeight / 2) {
      // Before reaching center - stay at minimum height
      videoContainer.style.height = '100px';
    }
  }

  // Initial check
  checkVideoExpansion();

  // Update on scroll
  window.addEventListener('scroll', checkVideoExpansion, { passive: true });
  window.addEventListener('resize', checkVideoExpansion);
  window.addEventListener('load', checkVideoExpansion);
})();