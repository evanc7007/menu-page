import { useEffect, useRef, useState } from "react";
import "./CategoryNav.css";

interface Props {
    categories: { id: string; title: string }[];
}

// Jump links that stay on screen: a swipeable strip on phones, a side list on wide screens.
function CategoryNav({ categories }: Props) {
    const [activeId, setActiveId] = useState(categories[0].id);
    const navRef = useRef<HTMLElement>(null);

    // Highlight the category currently being read
    useEffect(() => {
        const update = () => {
            let current = categories[0].id;
            for (const { id } of categories) {
                const section = document.getElementById(id);
                if (section && section.getBoundingClientRect().top <= 160) {
                    current = id;
                }
            }
            setActiveId(current);
        };
        update();
        window.addEventListener("scroll", update, { passive: true });
        return () => window.removeEventListener("scroll", update);
    }, [categories]);

    // Keep the highlighted link visible in the strip
    useEffect(() => {
        const nav = navRef.current;
        const link = nav?.querySelector<HTMLElement>("[aria-current]");
        if (nav && link) {
            nav.scrollLeft =
                link.offsetLeft - (nav.clientWidth - link.offsetWidth) / 2;
        }
    }, [activeId]);

    return (
        <nav className="categoryNav" aria-label="Menu categories" ref={navRef}>
            {categories.map(({ id, title }) => (
                <a
                    key={id}
                    href={`#${id}`}
                    aria-current={id === activeId ? "true" : undefined}
                >
                    {title}
                </a>
            ))}
        </nav>
    );
}

export default CategoryNav;
