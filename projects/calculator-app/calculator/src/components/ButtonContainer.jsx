
import CalcButton from "./CalcButton";
import styles from './ButtonContainer.module.css'

const calcButtons = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "+", "-", "*", "/", "=",'C']
function ButtonContainer() {
    return (
        <div className={styles['calculator-buttons-row']}>
            {calcButtons.map((button) => (
                <CalcButton key={button} value={button}></CalcButton>
            ))}

        </div>
    );
}

export default ButtonContainer