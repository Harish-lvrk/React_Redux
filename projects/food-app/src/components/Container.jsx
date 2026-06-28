
import styles from './Container.module.css';
function Container(props) {
    return (
        <div className={`${styles['kg_container']}  container`}>
            {props.children}
        </div>
    )
}

export default Container;