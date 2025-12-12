import React, { useState } from "react";
import Card from "./components/Card";
import Pagination from "./components/Pagination";
import "./App.css";

const data = [
  {
    id: 1,
    title: "Sed volutpat vitae id eleifend. Commodo...",
    desc: "Interdum pretium porttitor nibh cursus...",
    date: "Mon, 21 Dec 2020 14:57 GMT",
    img: "https://picsum.photos/id/1011/400/250"
  },
  {
    id: 2,
    title: "Risus natoque porta eget vestibulum...",
    desc: "Nec facilisis duis venenatis nulla porta...",
    date: "Mon, 21 Dec 2020 14:57 GMT",
    img: "https://picsum.photos/id/103/400/250"
  },
  {
    id: 3,
    title: "Magnis quisque non ullamcorper mus...",
    desc: "Amet vitae rhoncus nisi tellus eget ut vulputate...",
    date: "Mon, 21 Dec 2020 14:57 GMT",
    img: "https://picsum.photos/id/1003/400/250"
  },
  {
    id: 4,
    title: "Eu pellentesque aenean vel commodo in. Nibh...",
    desc: "Nullam tempus nisl laoreet arcu sit eget...",
    date: "Mon, 21 Dec 2020 14:57 GMT",
    img: "https://picsum.photos/id/237/400/250"
  },
  {
    id: 5,
    title: "Ut vestibulum amet orci lacus potenti eu cras...",
    desc: "Nulla gravida id quam rutrum. Aenean tempus...",
    date: "Mon, 21 Dec 2020 14:57 GMT",
    img: "https://picsum.photos/id/1062/400/250"
  },
  {
    id: 6,
    title: "Pretium duis dolor morbi rhoncus eleifend. Puru..",
    desc: "At vulputate ultricies sed euismod nulla...",
    date: "Mon, 21 Dec 2020 14:57 GMT",
    img: "https://picsum.photos/id/1027/400/250"
  }
];

function App() {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const indexLast = currentPage * itemsPerPage;
  const indexFirst = indexLast - itemsPerPage;
  const currentItems = data.slice(indexFirst, indexLast);

  return (
    <div className="container">
      <div className="grid">
        {currentItems.map((item) => (
          <Card key={item.id} item={item} />
        ))}
      </div>

      <Pagination
        totalItems={data.length}
        itemsPerPage={itemsPerPage}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />
    </div>
  );
}

export default App;
