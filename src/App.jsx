import { items } from "./data/data";
import "leaflet/dist/leaflet.css";  
import Map from "./components/Map.jsx";
import FilterableMenuTable from "./components/FilterableMenuTable.jsx";

export default function App() {
  return (
    <div className="container-fluid">
      <div className="row">
        <div className="col-8">
          <h1>Where we are ...</h1>
          <Map />
        </div>
        <div className="col-4">
          <h1 style={{ margin: '10px' }}>Menu</h1>
          <FilterableMenuTable items={items} />
        </div>
      </div>
    </div>
  )
}
