import "./Item.css";
import Pepper from "../spicy.png";
import type { MenuItem } from "../menuData";

function Item({ id, name, price, smallPrice, largeOnly, spicy, desc }: MenuItem) {
    return (
        <li className={spicy ? "item spicyItem" : "item"}>
            <div className="item-top">
                <span className="item-name">
                    {id ? `${id}. ${name}` : name}
                    {spicy && <img className="pepper" src={Pepper} alt="Spicy" />}
                </span>
                <span className="dots"></span>
                <span className="price">
                    {smallPrice && (
                        <span className="price-sm">
                            (Sm.) ${smallPrice.toFixed(2)}
                        </span>
                    )}
                    <span>
                        {(smallPrice || largeOnly) && "(Lg.) "}$
                        {price.toFixed(2)}
                    </span>
                </span>
            </div>
            {desc && <div className="desc">{desc}</div>}
        </li>
    );
}

export default Item;
