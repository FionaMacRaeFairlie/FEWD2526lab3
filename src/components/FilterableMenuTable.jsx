import { useState } from 'react';
import SearchBar from './SearchBar';
import MenuItem from './MenuItem';

const FilterableMenuTable = ({ items }) => {
    const [filterText, setFilterText] = useState('');
    const [inStockOnly, setInStockOnly] = useState(false);
    return (
        <div>
            <SearchBar
                filterText={filterText}
                inStockOnly={inStockOnly}
                onFilterTextChange={setFilterText}
                onInStockOnlyChange={setInStockOnly} />
            <MenuItem items={items}
                filterText={filterText}
                inStockOnly={inStockOnly} />
        </div>
    );
}
export default FilterableMenuTable;