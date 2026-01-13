  const sections = document.querySelectorAll("section");
        const navLinks = document.querySelectorAll(".nav-link");

        window.addEventListener("scroll", () => {
            let current = "";

            sections.forEach(section => {
                const sectionTop = section.offsetTop - 150;
                if (scrollY >= sectionTop) {
                    current = section.getAttribute("id");
                }
            });

            navLinks.forEach(a => {
                a.classList.remove("active");
                if (a.getAttribute("href").includes(current)) {
                    a.classList.add("active");
                }
            });
        });

    
        const fadeSections = document.querySelectorAll(".fade-section, .fade-up");

        const observer = new IntersectionObserver((entries) => {
           entries.forEach(entry => {
                 if (entry.isIntersecting) {
             entry.target.classList.add("show");
                 }
             });
     }, { threshold: 0.2 });

        fadeSections.forEach(sec => observer.observe(sec));