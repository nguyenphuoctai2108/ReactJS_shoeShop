import React, { Component } from "react";
import ProductList from "./ProductList";
import Modal from "./Modal";
import productsData from "./data.json";

export default class ShoesShop extends Component {
  state = {
    productDetail: productsData[0],
    isOpenModal: false,
  };

  setStateModal = (newProduct) => {
    this.setState({
      productDetail: newProduct,
      isOpenModal: true,
    });
  };

  closeModal = () => {
    this.setState({
      isOpenModal: false,
    });
  };

  render() {
    return (
      <div className="flex min-h-screen bg-white font-sans">
        {/* SIDEBAR - TỰ ĐỘNG RESPONSIVE (ẨN TRÊN MOBILE, HIỆN TRÊN PC) */}
        <div className="w-64 border-r border-gray-200 p-6 flex-col justify-between hidden md:flex shrink-0">
          <div className="space-y-6">
            <div className="text-xl font-bold tracking-tight text-gray-900 px-4">
              Navigation
            </div>
            <div className="space-y-1">
              <a
                href="#home"
                className="flex items-center px-4 py-3 text-sm font-semibold text-gray-900 border border-gray-300 rounded shadow-sm hover:bg-gray-50 transition-colors"
              >
                Home
              </a>
              <a
                href="#shop"
                className="flex items-center px-4 py-3 text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors"
              >
                Shop
              </a>
            </div>
          </div>
          <div className="text-xs text-gray-400 px-4">
            © 2026 CyberSoft Shoes Shop
          </div>
        </div>

        {/* MAIN CONTENT AREA - TỰ ĐỘNG GIÃN CÁCH THEO MÀN HÌNH */}
        <div className="flex-1 bg-white p-4 sm:p-8 md:p-12">
          <div className="max-w-7xl mx-auto">
            {/* Tiêu đề chính */}
            <div className="text-center mb-8 md:mb-12">
              <h1 className="text-3xl sm:text-4xl font-normal text-gray-800 tracking-wide">
                Shoes shop
              </h1>
            </div>

            {/* Danh sách sản phẩm */}
            <ProductList
              productsData={productsData}
              setStateModal={this.setStateModal}
            />

            {/* Khung hiển thị chi tiết */}
            <Modal
              content={this.state.productDetail}
              isOpen={this.state.isOpenModal}
              onClose={this.closeModal}
            />
          </div>
        </div>
      </div>
    );
  }
}
