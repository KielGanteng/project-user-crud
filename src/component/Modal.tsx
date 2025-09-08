import React from 'react';

interface ModalProps {
  show: boolean;
  onClose: () => void;
  title: string;
  message: string;
  onConfirm?: () => Promise<void>;
  isConfirmModal?: boolean;
}

export const Modal: React.FC<ModalProps> = ({ show, onClose, title, message, onConfirm, isConfirmModal = false }) => {
  if (!show) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-x-hidden overflow-y-auto outline-none focus:outline-none bg-gray-900 bg-opacity-50 transition-opacity duration-300">
      <div className="relative w-full max-w-lg mx-auto my-6">
        {/* Modal content */}
        <div className="relative flex flex-col w-full bg-white border-0 rounded-lg shadow-lg outline-none focus:outline-none">
          {/* Modal header */}
          <div className="flex items-start justify-between p-5 border-b border-solid border-gray-300 rounded-t">
            <h3 className="text-xl font-semibold text-gray-800">
              {title}
            </h3>
            <button
              className="p-1 ml-auto bg-transparent border-0 text-black opacity-50 float-right text-3xl leading-none font-semibold outline-none focus:outline-none hover:opacity-100"
              onClick={onClose}
            >
              <span className="bg-transparent text-gray-800 opacity-50 h-6 w-6 text-xl block outline-none focus:outline-none">×</span>
            </button>
          </div>
          {/* Modal body */}
          <div className="relative p-6 flex-auto">
            <p className="text-gray-600 leading-relaxed">
              {message}
            </p>
          </div>
          {/* Modal footer */}
          <div className="flex items-center justify-end p-6 border-t border-solid border-gray-300 rounded-b">
            {isConfirmModal && onConfirm ? (
              <>
                <button
                  className="px-4 py-2 text-white bg-red-600 rounded-lg hover:bg-red-700 transition-colors mr-2"
                  type="button"
                  onClick={onConfirm}
                >
                  Confirm
                </button>
                <button
                  className="px-4 py-2 text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300 transition-colors"
                  type="button"
                  onClick={onClose}
                >
                  Cancel
                </button>
              </>
            ) : (
              <button
                className="px-4 py-2 text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors"
                type="button"
                onClick={onClose}
              >
                Close
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

