// import bootstrap

import "bootstrap/dist/css/bootstrap.min.css";
import ItemsCotainer from "./components/ItemsContainer";
//import ItemsCotainer from "./components/ItemsContainer";
import Container from "./components/Container";
import Heading from "./components/Heading";
import InputComponent from "./components/InputComponent";
import ErrorMessage from "./ErrorMessage";
import { useState } from "react";
function App() {
  // let foodItems = ["Aloo Tikki", "Burger", "Noodles", "Biryani", "Salad"];


  let [foodItems, setFoodItems] = useState([
    'Apple',
    'Banana',
    'Orange',
    'Mango',
    'Pineapple',
  ]);


  

  // let [testValue, setTestValue] = useState("This is a test value");
  // console.log(testValue);

  // const handleInputChange = (event) => {
  //   setTestValue(event.target.value);
  //   // console.log(event.target.value);
  // }

  const handleKeyDown = (event) => {
    // console.log(event.key);
    if (event.key === "Enter") {
      const newFoodItem = event.target.value;
      console.log(newFoodItem);
      const newFoodItems = [...foodItems, newFoodItem];
      setFoodItems(newFoodItems);
      event.target.value = "";
    }
  }


  return (
    <>

      <Container>
        <Heading></Heading>
        <InputComponent handleKeyDown={handleKeyDown} ></InputComponent>
        {/* <p>{testValue}</p> */}
        <ItemsCotainer foodItems={foodItems}></ItemsCotainer>
        <ErrorMessage foodItems={foodItems}></ErrorMessage>

      </Container>
      

    </>
  );
}

export default App;