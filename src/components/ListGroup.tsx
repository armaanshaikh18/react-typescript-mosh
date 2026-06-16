import { useState } from "react";

interface Props {
  cities: string[];
  heading: string;
  onSelectedItems: (item: string) => void;
}

const ListGroup = ({ cities, heading, onSelectedItems }: Props) => {
  const [selectedIndex, setSelectedIndex] = useState(-1);

  return (
    <>
      <h1>{heading}</h1>
      {cities.length === 0 && <p>No cities found</p>}
      {cities.map((item, index) => (
        <ul className="list-group">
          <li
            key={item}
            className={
              selectedIndex === index
                ? "list-group-item active"
                : "list-group-item"
            }
            onClick={() => {
              setSelectedIndex(index);
              onSelectedItems(item);
            }}
          >
            {item}
          </li>
        </ul>
      ))}
    </>
  );
};

export default ListGroup;
