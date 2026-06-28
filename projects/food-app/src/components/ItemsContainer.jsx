import Item from "./Item";

import styles from "./Item.module.css";

function ItemsContainer({ foodItems }) {

    return (
        <ul className="list-group">
            {foodItems.map((item, index) => (
                <Item
                    key={item.id || index}
                    item={item}
                    handleBuyButton={
                        //change button color on click
                        (event) => {
                            console.log(`You have purchased ${item} : ${event}`);
                            // Add active class to the button
                            event.target.classList.add(styles["active"]);
                            // Add active class to the parent <li> to change its background
                            event.target.closest("li").classList.add(styles["active"]);
                        }
                    }
                />
            ))}
        </ul>
    );
}

export default ItemsContainer;