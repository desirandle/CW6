import React, { Component } from 'react';
// dropdown components for filter menu
import { DropdownButton, MenuItem } from 'react-bootstrap';
// list component to show filtered produce
import List from './List';

// wraps search bar, dropdown filter, and produce list
class FilteredList extends Component {
    // initialize state p
    constructor(props) {
        super(props);

        this.state = {
            search: "",
            type: "All"
        };
    }

    // updates search state in lowercase whenever the user types in 
    onSearch = (event) => {
        this.setState({ search: event.target.value.toLowerCase() });
    }

    onFilter = (eventKey) => {
        this.setState({ type: eventKey });
    }

    filterItem = (item) => {
        const matchesSearch = item.name
            .toLowerCase()
            .includes(this.state.search);
        const matchesType = this.state.type === "All"
            || item.type === this.state.type;
        return matchesSearch && matchesType;
    }

    render() {
        const filteredItems = (this.props.items || []).filter(this.filterItem);
        return (
            <div className="filtered-list-container">
                <h2>Produce Inventory</h2>

                <div className="filter-controls">
                    {/* controlled text triggers onsearch */}
                    <input
                        type="text"
                        className="search-input"
                        placeholder="Search produce (e.g. app)..."
                        value={this.state.search}
                        onChange={this.onSearch}
                    />

                    <DropdownButton
                        id="produce-type"
                        title={`Filter: ${this.state.type}`}
                        onSelect={this.onFilter}
                    >
                        <MenuItem eventKey="All">All</MenuItem>
                        <MenuItem eventKey="Fruit">Fruit</MenuItem>
                        <MenuItem eventKey="Vegetable">Vegetables</MenuItem>
                    </DropdownButton>
                </div>

                {/* pass filtered array down to list as props */}
                <List items={filteredItems} />
            </div>
        );
    }
}

export default FilteredList; 