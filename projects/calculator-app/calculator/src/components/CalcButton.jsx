import styles from './CalcButton.module.css'

function CalcButton({value}) {
    return (
      <button className={styles['calculator-button']} >{value}</button>
    );
}

export default CalcButton