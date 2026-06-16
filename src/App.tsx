import { useEffect, useState } from "react";
import Alert from "./components/Alert";
import Button from "./components/Button";
import ListGroup from "./components/ListGroup";
import Form from "./components/Form";

const App = () => {
  const [showAlert, setShowAlert] = useState(false);
  const [arr, setArr] = useState(["armaan", "shaikh"]);
  const cities = [
    "New York",
    "San Francisco",
    "India",
    "Tokyo",
    "London",
    "Paris",
  ];

  // setArr([...arr, "mohd"]);
  // const handleSelect = (item: string) => {
  //   console.log(item, "items");
  // };

  return (
    <div>
      <Form />
      {/* <h1>{arr}</h1> */}
      {/* <ListGroup
        cities={cities}
        heading="List of Cities"
        onSelectedItems={handleSelect}
      /> */}
      {/* <Button onClick={() => setShowAlert(true)} />
      {showAlert && (
        <Alert setAlert={() => setShowAlert(false)}>
          <>
            This is an <span>Alert components</span>
          </>
        </Alert>
      )} */}
    </div>
  );
};

export default App;
