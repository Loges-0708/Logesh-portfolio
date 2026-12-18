
// // =====================================
// // MOBILE MENU
// // =====================================

// const menuBtn = document.getElementById("menuBtn");
// const navLinks = document.getElementById("navLinks");

// if (menuBtn && navLinks) {
//     menuBtn.addEventListener("click", () => {
//         navLinks.classList.toggle("active");

//         // menuBtn.innerHTML = navLinks.classList.contains("active")
//         //     ? '<i class="fas fa-times"></i>'
//         //     : '<i class="fas fa-bars"></i>';
//     });

//      navLinks.querySelectorAll("a").forEach(link => {
//         link.addEventListener("click", () => {
//             navLinks.classList.remove("active");
//         });
//         });
// }


// // =====================================
// // PAGE LOAD - HOME
// // =====================================

// window.addEventListener("load", function () {
//     if (window.location.hash !== "#home") {
//         history.replaceState(null, "", "#home");
//     }

//     window.scrollTo(0, 0);
// });


// // =====================================
// // NAVBAR EXACT SECTION SCROLL
// // =====================================

// document.querySelectorAll(".nav-links a").forEach(link => {
//     link.addEventListener("click", function (e) {
//         e.preventDefault();

//         const targetId = this.getAttribute("href");
//         const target = document.querySelector(targetId);

//         if (!target) return;

//         const header = document.querySelector("header");
//         const headerHeight = header ? header.offsetHeight : 0;

//         const sectionPadding = targetId === "#home"
//             ? 0
//             : parseFloat(getComputedStyle(target).paddingTop) || 0;

//         const position =
//             target.getBoundingClientRect().top +
//             window.scrollY +
//             sectionPadding -
//             headerHeight;

//         window.scrollTo({
//             top: position,
//             behavior: "smooth"
//         });

//         // Close mobile menu
//         if (navLinks) {
//             navLinks.classList.remove("active");
//         }

//         if (menuBtn) {
//             menuBtn.innerHTML = '<i class="fas fa-bars"></i>';
//         }
//     });
// });


// // =====================================
// // CURRENT YEAR
// // =====================================

// const yearElement = document.getElementById("year");

// if (yearElement) {
//     yearElement.textContent = new Date().getFullYear();
// }


// // =====================================
// // SCROLL REVEAL ANIMATION
// // =====================================

// if ("IntersectionObserver" in window) {
//     const observer = new IntersectionObserver(entries => {
//         entries.forEach(entry => {
//             if (entry.isIntersecting) {
//                 entry.target.classList.add("show");
//                 observer.unobserve(entry.target);
//             }
//         });
//     }, {
//         threshold: 0.12
//     });

//     document.querySelectorAll(".reveal").forEach(element => {
//         observer.observe(element);
//     });

// } else {
//     document.querySelectorAll(".reveal").forEach(element => {
//         element.classList.add("show");
//     });
// }


// // =====================================
// // BACK TO HOME BUTTON
// // =====================================

// const backToTop = document.getElementById("backToTop");

// if (backToTop) {
//     window.addEventListener("scroll", () => {
//         if (window.scrollY > 300) {
//             backToTop.classList.add("show");
//         } else {
//             backToTop.classList.remove("show");
//         }
//     });
// }


// // =====================================
// // NEON PARTICLE ANIMATION
// // DARK MODE ONLY
// // =====================================

// const canvas = document.getElementById("particles-bg");

// if (canvas) {
//     const ctx = canvas.getContext("2d");

//     let particles = [];

//     let mouse = {
//         x: null,
//         y: null
//     };

//     let animationFrame = null;
//     let particlesEnabled = true;


//     // RESIZE CANVAS

//     function resizeCanvas() {
//         const dpr = Math.min(window.devicePixelRatio || 1, 2);

//         canvas.width = window.innerWidth * dpr;
//         canvas.height = window.innerHeight * dpr;

//         canvas.style.width = window.innerWidth + "px";
//         canvas.style.height = window.innerHeight + "px";

//         ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

//         particles = [];

//         const count = Math.min(
//             90,
//             Math.floor(
//                 (window.innerWidth * window.innerHeight) / 12000
//             )
//         );

//         for (let i = 0; i < count; i++) {
//             particles.push({
//                 x: Math.random() * window.innerWidth,
//                 y: Math.random() * window.innerHeight,
//                 vx: (Math.random() - 0.5) * 0.5,
//                 vy: (Math.random() - 0.5) * 0.5,
//                 size: Math.random() * 2 + 1
//             });
//         }
//     }


//     // MOUSE INTERACTION

//     window.addEventListener("resize", resizeCanvas);

//     window.addEventListener("mousemove", function (e) {
//         mouse.x = e.clientX;
//         mouse.y = e.clientY;
//     });

//     window.addEventListener("mouseout", function (e) {
//         if (!e.relatedTarget) {
//             mouse.x = null;
//             mouse.y = null;
//         }
//     });


//     // ANIMATE PARTICLES

//     function animateParticles() {
//         if (!particlesEnabled) return;

//         ctx.clearRect(
//             0,
//             0,
//             window.innerWidth,
//             window.innerHeight
//         );

//         particles.forEach((p, i) => {
//             p.x += p.vx;
//             p.y += p.vy;

//             if (p.x < 0 || p.x > window.innerWidth) {
//                 p.vx *= -1;
//             }

//             if (p.y < 0 || p.y > window.innerHeight) {
//                 p.vy *= -1;
//             }

//             // Mouse interaction
//             if (mouse.x !== null && mouse.y !== null) {
//                 const dx = p.x - mouse.x;
//                 const dy = p.y - mouse.y;

//                 const distance = Math.sqrt(dx * dx + dy * dy);

//                 if (distance < 100 && distance > 0) {
//                     p.x += (dx / distance) * 0.5;
//                     p.y += (dy / distance) * 0.5;
//                 }
//             }

//             // Draw particle
//             ctx.beginPath();

//             ctx.arc(
//                 p.x,
//                 p.y,
//                 p.size,
//                 0,
//                 Math.PI * 2
//             );

//             ctx.fillStyle = "rgba(0, 229, 168, 0.7)";
//             ctx.fill();

//             // Connect nearby particles
//             for (let j = i + 1; j < particles.length; j++) {
//                 const other = particles[j];

//                 const dx = p.x - other.x;
//                 const dy = p.y - other.y;

//                 const distance = Math.sqrt(dx * dx + dy * dy);

//                 if (distance < 120) {
//                     ctx.beginPath();

//                     ctx.moveTo(p.x, p.y);
//                     ctx.lineTo(other.x, other.y);

//                     ctx.strokeStyle =
//                         `rgba(0, 229, 168, ${0.15 * (1 - distance / 120)})`;

//                     ctx.lineWidth = 0.7;
//                     ctx.stroke();
//                 }
//             }
//         });

//         animationFrame = requestAnimationFrame(animateParticles);
//     }


//     // ENABLE PARTICLES

//     function enableParticles() {
//         if (particlesEnabled) return;

//         particlesEnabled = true;

//         resizeCanvas();
//         animateParticles();
//     }


//     // DISABLE PARTICLES

//     function disableParticles() {
//         particlesEnabled = false;

//         if (animationFrame !== null) {
//             cancelAnimationFrame(animationFrame);
//             animationFrame = null;
//         }

//         ctx.clearRect(
//             0,
//             0,
//             window.innerWidth,
//             window.innerHeight
//         );
//     }


//     // INITIAL SETUP

//     resizeCanvas();
//     animateParticles();

//     // Expose controls for theme toggle
//     window.enablePortfolioParticles = enableParticles;
//     window.disablePortfolioParticles = disableParticles;
// }


// // =====================================
// // PORTFOLIO INTRO ANIMATION
// // =====================================

// const intro = document.getElementById("intro-screen");
// const progress = document.getElementById("intro-progress");
// const percent = document.getElementById("intro-percent");
// const status = document.getElementById("intro-status");

// if (intro && progress && percent && status) {
//     let count = 0;

//     const introInterval = setInterval(() => {
//         count++;

//         progress.style.width = count + "%";
//         percent.textContent = count + "%";

//         if (count >= 100) {
//             clearInterval(introInterval);

//             status.textContent = "PORTFOLIO READY!";

//             setTimeout(() => {
//                 intro.classList.add("hide");
//             }, 400);
//         }
//     }, 25);
// }


// // =====================================
// // DARK / LIGHT THEME TOGGLE
// // =====================================

// const themeToggle = document.getElementById("themeToggle");

// if (themeToggle) {
//     const themeMeta = document.querySelector(
//         'meta[name="theme-color"]'
//     );

//     let savedTheme = "dark";

//     try {
//         savedTheme = localStorage.getItem("portfolio-theme") || "dark";
//     } catch (error) {
//         savedTheme = "dark";
//     }


//     // SET THEME

//     function setTheme(theme) {
//         document.documentElement.setAttribute("data-theme", theme);

//         if (theme === "light") {

//             // Light mode
//             themeToggle.setAttribute("data-tooltip", "Dark Mode");
//             themeToggle.setAttribute("aria-label", "Switch to dark mode");

//             if (themeMeta) {
//                 themeMeta.setAttribute("content", "#f4f7f6");
//             }

//             // Stop and hide green particles
//             if (window.disablePortfolioParticles) {
//                 window.disablePortfolioParticles();
//             }

//             // Hide other green moving background canvas
//             const flowCanvas = document.getElementById("flow-bg");

//             if (flowCanvas) {
//                 flowCanvas.style.display = "none";
//             }

//         } else {

//             // Dark mode
//             themeToggle.setAttribute("data-tooltip", "Light Mode");
//             themeToggle.setAttribute("aria-label", "Switch to light mode");

//             if (themeMeta) {
//                 themeMeta.setAttribute("content", "#080b12");
//             }

//             // Show green moving background canvas
//             const flowCanvas = document.getElementById("flow-bg");

//             if (flowCanvas) {
//                 flowCanvas.style.display = "block";
//             }

//             // Restart particles
//             if (window.enablePortfolioParticles) {
//                 window.enablePortfolioParticles();
//             }
//         }

//         try {
//             localStorage.setItem("portfolio-theme", theme);
//         } catch (error) {}
//     }


//     // APPLY SAVED THEME

//     setTheme(savedTheme);


//     // TOGGLE THEME

//     themeToggle.addEventListener("click", function () {
//         const currentTheme =
//             document.documentElement.getAttribute("data-theme");

//         const newTheme =
//             currentTheme === "dark" ? "light" : "dark";

//         setTheme(newTheme);
//     });
// }


// // =====================================
// // NAVBAR ACTIVE CAPSULE
// // CLICK + SCROLL DETECTION
// // =====================================

// document.addEventListener("DOMContentLoaded", function () {

//     const navLinks = document.querySelectorAll(".nav-links a");

//     const sections = Array.from(navLinks)
//         .map(link => {
//             const href = link.getAttribute("href");

//             if (!href || !href.startsWith("#")) return null;

//             return document.querySelector(href);
//         })
//         .filter(Boolean);


//     // SET ACTIVE SECTION

//     function setActiveSection(sectionId) {
//         navLinks.forEach(link => {
//             const href = link.getAttribute("href");
//             const active = href === "#" + sectionId;

//             link.classList.toggle("active", active);

//             if (active) {
//                 link.setAttribute("aria-current", "location");
//             } else {
//                 link.removeAttribute("aria-current");
//             }
//         });
//     }


//     // UPDATE ACTIVE SECTION ON SCROLL

//     function updateActiveSection() {
//         const scrollPosition =
//             window.scrollY + window.innerHeight * 0.35;

//         let currentSection = sections[0];

//         sections.forEach(section => {
//             if (section.offsetTop <= scrollPosition) {
//                 currentSection = section;
//             }
//         });

//         if (currentSection) {
//             setActiveSection(currentSection.id);
//         }
//     }


//     // CLICK DETECTION

//     navLinks.forEach(link => {
//         link.addEventListener("click", function () {
//             const href = this.getAttribute("href");

//             if (href && href.startsWith("#")) {
//                 setActiveSection(href.substring(1));
//             }
//         });
//     });


//     // SCROLL DETECTION

//     window.addEventListener("scroll", updateActiveSection, {
//         passive: true
//     });


//     // INITIAL ACTIVE SECTION

//     updateActiveSection();

// });

// document.addEventListener("DOMContentLoaded", () => {

//     const profile = document.querySelector(".profile-box");
//     const intro = document.getElementById("intro-screen");

//     if (!profile) return;

//     function showProfile() {
//         setTimeout(() => {
//             profile.classList.add("profile-popup");
//         }, 300);
//     }

//     if (!intro || intro.classList.contains("hide")) {
//         showProfile();
//         return;
//     }

//     const observer = new MutationObserver(() => {
//         if (intro.classList.contains("hide")) {
//             observer.disconnect();
//             showProfile();
//         }
//     });

//     observer.observe(intro, {
//         attributes: true,
//         attributeFilter: ["class"]
//     });

// });



// =====================================
// MOBILE LEFT SIDE MENU
// =====================================

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if (menuBtn && navLinks) {

    function openMobileMenu() {

        navLinks.classList.add("active");

        menuBtn.innerHTML = '<i class="fas fa-times" aria-hidden="true"></i>';

        menuBtn.setAttribute("aria-expanded", "true");
        menuBtn.setAttribute("aria-label", "Close menu");

    }

    function closeMobileMenu() {

        navLinks.classList.remove("active");

        menuBtn.innerHTML = '<i class="fas fa-bars" aria-hidden="true"></i>';

        menuBtn.setAttribute("aria-expanded", "false");
        menuBtn.setAttribute("aria-label", "Open menu");

    }

    // HAMBURGER / X BUTTON
    menuBtn.addEventListener("click", function (event) {

        event.preventDefault();
        event.stopPropagation();

        if (navLinks.classList.contains("active")) {
            closeMobileMenu();
        } else {
            openMobileMenu();
        }

    });

    // NAVIGATION LINK CLICK
    navLinks.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", function () {
            closeMobileMenu();
        });

    });

    // CLICK OUTSIDE
    document.addEventListener("click", function (event) {

        if (
            navLinks.classList.contains("active") &&
            !navLinks.contains(event.target) &&
            !menuBtn.contains(event.target)
        ) {
            closeMobileMenu();
        }

    });

    // ESCAPE KEY
    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {
            closeMobileMenu();
        }

    });

    // RESIZE
    window.addEventListener("resize", function () {

        if (window.innerWidth > 850) {
            closeMobileMenu();
        }

    });

}


// =====================================
// PAGE LOAD - HOME
// =====================================

window.addEventListener("load", function () {
    if (window.location.hash !== "#home") {
        history.replaceState(null, "", "#home");
    }

    window.scrollTo(0, 0);
});


// =====================================
// NAVBAR EXACT SECTION SCROLL
// =====================================

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", function (e) {

        const targetId = this.getAttribute("href");

        // Download links should work normally
        if (
            this.hasAttribute("download") ||
            !targetId ||
            !targetId.startsWith("#")
        ) {
            return;
        }

        e.preventDefault();

        const target = document.querySelector(targetId);

        if (!target) return;

        const header = document.querySelector("header");
        const headerHeight = header ? header.offsetHeight : 0;

        const sectionPadding = targetId === "#home"
            ? 0
            : parseFloat(getComputedStyle(target).paddingTop) || 0;

        const position =
            target.getBoundingClientRect().top +
            window.scrollY +
            sectionPadding -
            headerHeight;

        window.scrollTo({
            top: position,
            behavior: "smooth"
        });

        if (navLinks) {
            navLinks.classList.remove("active");
        }

        if (menuBtn) {
            menuBtn.innerHTML = '<i class="fas fa-bars"></i>';
            menuBtn.setAttribute("aria-expanded", "false");
            menuBtn.setAttribute("aria-label", "Open menu");
        }

    });

});


// =====================================
// CURRENT YEAR
// =====================================

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


// =====================================
// SCROLL REVEAL ANIMATION
// =====================================

if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {
                entry.target.classList.add("show");
                observer.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.12
    });

    document.querySelectorAll(".reveal").forEach(element => {
        observer.observe(element);
    });

} else {

    document.querySelectorAll(".reveal").forEach(element => {
        element.classList.add("show");
    });

}


// =====================================
// BACK TO HOME BUTTON
// =====================================

const backToTop = document.getElementById("backToTop");

if (backToTop) {

    window.addEventListener("scroll", () => {

        if (window.scrollY > 300) {
            backToTop.classList.add("show");
        } else {
            backToTop.classList.remove("show");
        }

    });

}


// =====================================
// NEON PARTICLE ANIMATION
// DARK MODE ONLY
// =====================================

const canvas = document.getElementById("particles-bg");

if (canvas) {

    const ctx = canvas.getContext("2d");

    let particles = [];

    let mouse = {
        x: null,
        y: null
    };

    let animationFrame = null;
    let particlesEnabled = true;


    // RESIZE CANVAS

    function resizeCanvas() {

        const dpr = Math.min(window.devicePixelRatio || 1, 2);

        canvas.width = window.innerWidth * dpr;
        canvas.height = window.innerHeight * dpr;

        canvas.style.width = window.innerWidth + "px";
        canvas.style.height = window.innerHeight + "px";

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        particles = [];

        const count = Math.min(
            90,
            Math.floor(
                (window.innerWidth * window.innerHeight) / 12000
            )
        );

        for (let i = 0; i < count; i++) {

            particles.push({
                x: Math.random() * window.innerWidth,
                y: Math.random() * window.innerHeight,
                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.5,
                size: Math.random() * 2 + 1
            });

        }

    }


    // MOUSE INTERACTION

    window.addEventListener("resize", resizeCanvas);

    window.addEventListener("mousemove", function (e) {

        mouse.x = e.clientX;
        mouse.y = e.clientY;

    });

    window.addEventListener("mouseout", function (e) {

        if (!e.relatedTarget) {
            mouse.x = null;
            mouse.y = null;
        }

    });


    // ANIMATE PARTICLES

    function animateParticles() {

        if (!particlesEnabled) return;

        ctx.clearRect(
            0,
            0,
            window.innerWidth,
            window.innerHeight
        );

        particles.forEach((p, i) => {

            p.x += p.vx;
            p.y += p.vy;

            if (p.x < 0 || p.x > window.innerWidth) {
                p.vx *= -1;
            }

            if (p.y < 0 || p.y > window.innerHeight) {
                p.vy *= -1;
            }

            // Mouse interaction

            if (mouse.x !== null && mouse.y !== null) {

                const dx = p.x - mouse.x;
                const dy = p.y - mouse.y;

                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < 100 && distance > 0) {

                    p.x += (dx / distance) * 0.5;
                    p.y += (dy / distance) * 0.5;

                }

            }

            // Draw particle

            ctx.beginPath();

            ctx.arc(
                p.x,
                p.y,
                p.size,
                0,
                Math.PI * 2
            );

            ctx.fillStyle = "rgba(0, 229, 168, 0.7)";
            ctx.fill();

            // Connect nearby particles

            for (let j = i + 1; j < particles.length; j++) {

                const other = particles[j];

                const dx = p.x - other.x;
                const dy = p.y - other.y;

                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < 120) {

                    ctx.beginPath();

                    ctx.moveTo(p.x, p.y);
                    ctx.lineTo(other.x, other.y);

                    ctx.strokeStyle =
                        `rgba(0, 229, 168, ${0.15 * (1 - distance / 120)})`;

                    ctx.lineWidth = 0.7;
                    ctx.stroke();

                }

            }

        });

        animationFrame = requestAnimationFrame(animateParticles);

    }


    // ENABLE PARTICLES

    function enableParticles() {

        if (particlesEnabled) return;

        particlesEnabled = true;

        resizeCanvas();
        animateParticles();

    }


    // DISABLE PARTICLES

    function disableParticles() {

        particlesEnabled = false;

        if (animationFrame !== null) {

            cancelAnimationFrame(animationFrame);
            animationFrame = null;

        }

        ctx.clearRect(
            0,
            0,
            window.innerWidth,
            window.innerHeight
        );

    }


    // INITIAL SETUP

    resizeCanvas();
    animateParticles();

    window.enablePortfolioParticles = enableParticles;
    window.disablePortfolioParticles = disableParticles;

}


// =====================================
// PORTFOLIO INTRO ANIMATION
// =====================================

const intro = document.getElementById("intro-screen");
const progress = document.getElementById("intro-progress");
const percent = document.getElementById("intro-percent");
const status = document.getElementById("intro-status");

if (intro && progress && percent && status) {

    // Intro start aagumbodhu scrollbar hide pannum
    document.body.classList.add("intro-loading");

    let count = 0;

    const introInterval = setInterval(() => {

        count++;

        progress.style.width = count + "%";
        percent.textContent = count + "%";

        if (count >= 100) {

            clearInterval(introInterval);

            status.textContent = "PORTFOLIO READY!";

            setTimeout(() => {
                intro.classList.add("hide");
                document.body.classList.remove("intro-loading");
            }, 400);

        }

    }, 25);

}


// =====================================
// CIRCULAR THEME TOGGLE
// =====================================

const themeToggle = document.getElementById("themeToggle");

if (themeToggle) {

    const themeMeta = document.getElementById("themeMeta");
    const flowCanvas = document.getElementById("flow-bg");

    // GET SAVED THEME
    let savedTheme = "dark";

    try {
        savedTheme = localStorage.getItem("theme") || "dark";
    } catch (error) {
        savedTheme = "dark";
    }

    // UPDATE THEME
    function setTheme(theme) {

        document.documentElement.setAttribute("data-theme", theme);

        const isLight = theme === "light";

        themeToggle.setAttribute("aria-pressed", String(isLight));

        themeToggle.setAttribute(
            "aria-label",
            isLight ? "Switch to dark mode" : "Switch to light mode"
        );

        themeToggle.setAttribute(
            "data-tooltip",
            isLight ? "Dark Mode" : "Light Mode"
        );

        if (themeMeta) {
            themeMeta.setAttribute(
                "content",
                isLight ? "#f4f7f6" : "#080b12"
            );
        }

        // LIGHT MODE
        if (isLight) {

            if (window.disablePortfolioParticles) {
                window.disablePortfolioParticles();
            }

            if (flowCanvas) {
                flowCanvas.style.display = "none";
            }

        }

        // DARK MODE
        else {

            if (flowCanvas) {
                flowCanvas.style.display = "block";
            }

            if (window.enablePortfolioParticles) {
                window.enablePortfolioParticles();
            }

        }

        // SAVE THEME
        try {
            localStorage.setItem("theme", theme);
        } catch (error) {
            // Continue without saving
        }

    }

    // INITIAL THEME
    setTheme(savedTheme === "light" ? "light" : "dark");

    // TOGGLE CLICK
    themeToggle.addEventListener("click", function () {

        const currentTheme =
            document.documentElement.getAttribute("data-theme");

        setTheme(currentTheme === "dark" ? "light" : "dark");

    });

}



// =====================================
// NAVBAR ACTIVE CAPSULE
// CLICK + SCROLL DETECTION
// =====================================

document.addEventListener("DOMContentLoaded", function () {

    const navLinksList = document.querySelectorAll(".nav-links a");

    const sections = Array.from(navLinksList)
        .map(link => {

            const href = link.getAttribute("href");

            if (!href || !href.startsWith("#")) return null;

            return document.querySelector(href);

        })
        .filter(Boolean);


    // SET ACTIVE SECTION

    function setActiveSection(sectionId) {

        navLinksList.forEach(link => {

            const href = link.getAttribute("href");
            const active = href === "#" + sectionId;

            link.classList.toggle("active", active);

            if (active) {
                link.setAttribute("aria-current", "location");
            } else {
                link.removeAttribute("aria-current");
            }

        });

    }


    // UPDATE ACTIVE SECTION ON SCROLL

    function updateActiveSection() {

        const scrollPosition =
            window.scrollY + window.innerHeight * 0.35;

        let currentSection = sections[0];

        sections.forEach(section => {

            if (section.offsetTop <= scrollPosition) {
                currentSection = section;
            }

        });

        if (currentSection) {
            setActiveSection(currentSection.id);
        }

    }


    // CLICK DETECTION

    navLinksList.forEach(link => {

        link.addEventListener("click", function () {

            const href = this.getAttribute("href");

            if (href && href.startsWith("#")) {
                setActiveSection(href.substring(1));
            }

        });

    });


    // SCROLL DETECTION

    window.addEventListener("scroll", updateActiveSection, {
        passive: true
    });


    // INITIAL ACTIVE SECTION

    updateActiveSection();

});


// =====================================
// PROFILE POPUP AFTER INTRO
// =====================================

document.addEventListener("DOMContentLoaded", () => {

    const profile = document.querySelector(".profile-box");
    const introScreen = document.getElementById("intro-screen");

    if (!profile) return;

    function showProfile() {

        setTimeout(() => {
            profile.classList.add("profile-popup");
        }, 300);

    }

    if (!introScreen || introScreen.classList.contains("hide")) {

        showProfile();
        return;

    }

    const observer = new MutationObserver(() => {

        if (introScreen.classList.contains("hide")) {

            observer.disconnect();
            showProfile();

        }

    });

    observer.observe(introScreen, {
        attributes: true,
        attributeFilter: ["class"]
    });

});
