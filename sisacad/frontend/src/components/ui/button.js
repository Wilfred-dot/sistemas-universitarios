export function Button({ children, onClick, className }) {
    return (
      <button className={`px-4 py-2 rounded-lg bg-black text-white hover:bg-gray-800 ${className}`} onClick={onClick}>
        {children}
      </button>
    );
  }
  