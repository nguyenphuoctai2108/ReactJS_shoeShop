import React, { Component } from "react";

export default class ProductItem extends Component {
  render() {
    const { item, setStateModal } = this.props;

    return (
      <div className="bg-white border border-gray-200 p-4 flex flex-col justify-between transition-all hover:shadow-md">
        {/* Khung chứa ảnh - Chiều cao co giãn h-48 đến h-64 linh hoạt */}
        <div
          className="h-48 sm:h-64 w-full flex items-center justify-center bg-transparent p-2 cursor-pointer"
          onClick={() => setStateModal(item)}
        >
          <img
            className="max-h-full max-w-full object-contain"
            src={item.image}
            alt={item.name}
          />
        </div>

        {/* Thông tin sản phẩm */}
        <div className="pt-4 flex flex-col justify-between flex-1">
          <div className="mb-4">
            <h2 className="text-sm sm:text-base font-normal text-gray-900 line-clamp-1 mb-1">
              {item.name}
            </h2>
            <p className="text-xs sm:text-sm font-semibold text-gray-500">
              {item.price} $
            </p>
          </div>

          {/* Nút add to carts vuông vức */}
          <div className="mt-auto">
            <button
              onClick={() => setStateModal(item)}
              className="w-full bg-black text-white text-xs font-normal py-2.5 px-4 rounded-sm hover:bg-gray-800 transition-colors flex items-center justify-center gap-1"
            >
              add to carts <span className="text-sm">🛒</span>
            </button>
          </div>
        </div>
      </div>
    );
  }
}
