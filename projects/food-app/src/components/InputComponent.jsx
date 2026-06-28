import styles from "./InputComponent.module.css"

function InputComponent({handleKeyDown}) {
    // const handleInputChange = (event) => {
    //     console.log(event.target.value);
    // }
    return (
        <input type="text" placeholder="Enter Food Item" 
        onKeyDown={handleKeyDown}/>
    )
}

export default InputComponent;