// Initial animations using standard CSS and JS observers if Motion isn't available
document.addEventListener("DOMContentLoaded", () => {
    const observerOptions = {
        threshold: 0.1
    };

    const revealOnScroll = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0) scale(1)";
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Initial Hero Animation
    setTimeout(() => {
        const title = document.querySelector(".hero-title");
        const subtitle = document.querySelector(".hero-subtitle");
        const image = document.querySelector(".hero-image");

        if (title) { title.style.opacity = "1"; title.style.transform = "translateY(0)"; title.style.transition = "all 1s ease-out"; }
        if (subtitle) { subtitle.style.opacity = "1"; subtitle.style.transform = "translateY(0)"; subtitle.style.transition = "all 1s ease-out 0.3s"; }
        if (image) { image.style.opacity = "1"; image.style.transform = "scale(1)"; image.style.transition = "all 1.5s ease-out 0.6s"; }
    }, 100);

    // Details & Price Sections
    document.querySelectorAll(".detail-text-container, .price-content").forEach(el => {
        el.style.transition = "all 1s cubic-bezier(0.17, 0.55, 0.55, 1)";
        revealOnScroll.observe(el);
    });

    // Simple Parallax Effect on Scroll
    window.addEventListener("scroll", () => {
        const scrolled = window.scrollY;
        const heroImage = document.querySelector(".hero-image-container");
        if (heroImage) {
            heroImage.style.transform = `translateY(${scrolled * 0.3}px) scale(${1 + scrolled * 0.0005})`;
            heroImage.style.opacity = 1 - scrolled / 1000;
        }
    });

    // Stagger Price List Items
    const priceSection = document.querySelector(".price-section");
    const priceObserver = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
            document.querySelectorAll(".price-details-box li").forEach((li, index) => {
                setTimeout(() => {
                    li.style.opacity = "1";
                    li.style.transform = "translateX(0)";
                    li.style.transition = "all 0.5s ease-out";
                }, index * 100 + 500);
            });
        }
    }, { threshold: 0.5 });
    
    if (priceSection) priceObserver.observe(priceSection);
});
