import styles from "./Item.module.css"
function Item({item , handleBuyButton}){

    // const handleBuyButton = (event) => {
    //     // adding the 0.5 sec delay after clicking the button
    //     const promise = new Promise((resolve, reject) => {
    //         setTimeout(() => {
    //             resolve(event);
    //         }, 500);
    //     });
    //     promise.then((event) => {
    //         console.log(`You have purchased ${item}`);
    //         console.log(event);
    //     });
    // }

    return (
    
    <li className={`${styles["kg-item"]} list-group-item`}>
        <span className={styles["kg-span"]}>{item}</span>
         <button type="button" className={`${styles.button} btn btn-info`}
         onClick={handleBuyButton}   
         >Buy</button>
    </li>
   

    );
}

export default Item