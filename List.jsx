import React, { Component } from 'react';

// component that takes the filtered array from props and renders each item
class List extends Component {
    // helper method to loop through props.items and build list elements
    renderList() {
        // grab the items array passed down from filteredlist
        const { items } = this.props;

        // show a quick fallback message if nothing matches the search/filter
        if (!items || items.length === 0) {
            return <p className="empty-message">No matching produce items.</p>;
        }

        // map each produce object into a list item with its name and type
        return items.map((item) => (
            // using name and type together as a unique key for react
            <li key={`${item.name}-${item.type}`} className="list-item">
                <span>{item.name}</span>
                <span className="item-type">{item.type}</span>
            </li>
        ));
    }

    render() {
        // wrap the mapped list items inside an unordered list
        return (
            <ul className="produce-list">
                {this.renderList()}
            </ul>
        );
    }
}

export default List;