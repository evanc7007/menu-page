import CategoryNav from "../assets/components/CategoryNav";
import Item from "../assets/components/Item";
import { menu } from "../assets/menuData";
import Pepper from "../assets/spicy.png";
import MenuCover from "../assets/menu2026_02.jpg";
import MenuInside from "../assets/menu2026_01.jpg";
import "./menu.css";

const categories = menu.map((category) => ({
    ...category,
    id: category.title.toLowerCase().replace(/[^a-z]+/g, "-"),
}));

function Menu() {
    return (
        <div className="menu-content">
            <h1 className="menuTitle">Menu</h1>
            <div className="menuNotes">
                <div>
                    <img className="pepper" src={Pepper} alt="Pepper" /> Indicates
                    spicy. Spice level can be adjusted.
                </div>
                <div>
                    Exchange white rice for fried rice for $1, or rice for noodles
                    for $2.
                </div>
            </div>

            <div className="menuLayout">
                <CategoryNav categories={categories} />
                <div>
                    {categories.map(({ id, title, note, items }) => (
                        <section className="menuSection" id={id} key={id}>
                            <h2>{title}</h2>
                            {note && <div className="sectionNote">{note}</div>}
                            <ul>
                                {items.map((item) => (
                                    <Item key={item.id ?? item.name} {...item} />
                                ))}
                            </ul>
                        </section>
                    ))}
                </div>
            </div>

            <h2 className="printedMenuTitle">Printed Menu</h2>
            <p className="printedMenuNote">Click an image to view full size.</p>
            <div className="printedMenuGrid">
                <a href={MenuCover} target="_blank" rel="noopener noreferrer">
                    <img src={MenuCover} alt="Printed menu — cover and special combinations" />
                </a>
                <a href={MenuInside} target="_blank" rel="noopener noreferrer">
                    <img src={MenuInside} alt="Printed menu — full menu details" />
                </a>
            </div>

            <div className="bottomgap"></div>
        </div>
    );
}

export default Menu;
