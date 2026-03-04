

const Modal = ({ title, children }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
      <div 
        className="relative w-full max-w-md mx-4 sm:mx-6 lg:max-w-lg bg-gray-800 text-gray-100 rounded-xl shadow-2xl border border-gray-700/50 overflow-hidden"
      >
        <div className="px-6 py-4 border-b border-gray-700/70 bg-gray-900/40">
          <h2 className="text-xl font-semibold text-white">{title}</h2>
        </div>

        <div className="p-6">{children}</div>
      </div>
    </div>
  );
};

export default Modal;