import { items } from "./data/data";
import FilterableMenuTable from "./components/FilterableMenuTable.jsx";

export default function App() {
  return (
  <>
    <h1 style={{ margin: '10px' }}>Menu</h1>
     <FilterableMenuTable items={items} />
    </>
  )
}
