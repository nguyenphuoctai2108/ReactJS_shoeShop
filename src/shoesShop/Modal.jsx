import React, { Component } from "react";

export default class Modal extends Component {
  render() {
    const { content, isOpen, onClose } = this.props;

    if (!isOpen) return null;

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-x-hidden overflow-y-auto">
        {/* Lớp nền mờ phía sau */}
        <div
          className="fixed inset-0 bg-gray-900/40 backdrop-blur-sm transition-opacity"
          onClick={onClose}
        ></div>

        {/* Thân hộp thoại Modal Responsive */}
        <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-2xl mx-auto z-50 overflow-hidden border border-gray-100 transform transition-all animate-in fade-in zoom-in-95 duration-200">
          <div className="flex items-center justify-between p-4 sm:p-5 border-b border-gray-100 bg-gray-50/50">
            <h3 className="text-lg sm:text-xl font-bold text-gray-900 truncate max-w-[85%]">
              {content.name}
            </h3>
            <button
              className="text-gray-400 hover:text-gray-600 text-2xl font-semibold p-1 transition-colors outline-none"
              onClick={onClose}
            >
              &times;
            </button>
          </div>

          <div className="p-4 sm:p-6 max-h-[70vh] overflow-y-auto">
            {/* Chia cột: 1 cột trên Mobile, 2 cột trên PC */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
              <div className="bg-gray-50 p-4 rounded-xl flex items-center justify-center h-48 sm:h-60 border border-gray-100">
                <img
                  src={content.image}
                  alt={content.name}
                  className="max-h-full max-w-full object-contain"
                />
              </div>
              <div className="space-y-4">
                <p className="text-2xl sm:text-3xl font-black text-red-500">
                  {content.price} $
                </p>
                <div>
                  <span className="font-bold text-gray-800 text-xs tracking-wide uppercase block mb-1">
                    Mô tả ngắn:
                  </span>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {content.shortDescription}
                  </p>
                </div>
                <div>
                  <span className="font-bold text-gray-800 text-xs tracking-wide uppercase block mb-1">
                    Chi tiết sản phẩm:
                  </span>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {content.description}
                  </p>
                </div>
                <div className="text-sm text-gray-600 flex items-center gap-2 pt-1">
                  <span className="font-bold text-gray-800 text-xs tracking-wide uppercase">
                    Số lượng:
                  </span>
                  <span className="inline-flex items-center bg-green-50 text-green-700 text-xs font-bold px-2.5 py-0.5 rounded border border-green-200">
                    {content.quantity} còn lại
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-end p-4 border-t border-gray-100 bg-gray-50 gap-2">
            <button
              className="px-4 py-2 text-sm font-semibold text-gray-500 hover:text-gray-700 transition-colors"
              onClick={onClose}
            >
              Đóng
            </button>
            <button className="bg-black text-white font-semibold text-sm px-4 py-2 sm:px-5 sm:py-2.5 rounded hover:bg-gray-800 transition-colors">
              Mua ngay
            </button>
          </div>
        </div>
      </div>
    );
  }
}
