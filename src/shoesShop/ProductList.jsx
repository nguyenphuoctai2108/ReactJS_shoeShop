import React, { Component } from "react";
import ProductItem from "./ProductItem";

export default class ProductList extends Component {
  render() {
    const { productsData, setStateModal } = this.props;

    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {productsData.map((product) => {
          return (
            <ProductItem
              key={product.id}
              item={product}
              setStateModal={setStateModal}
            />
          );
        })}
      </div>
    );
  }
}
