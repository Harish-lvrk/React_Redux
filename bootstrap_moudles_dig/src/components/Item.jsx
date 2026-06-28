
import styles from './Item.module.css'



function Item({ item }) {
    return (<li className={`list-group-item  ${styles['list-item-style']}`}>
        <span className={styles['item-bg-col']}>{item}</span></li>);
}

export default Item