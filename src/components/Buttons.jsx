

export default function Button({ text, onClick }) {
  return (
    <button
      onClick={onClick}
      className="px-6 py-3 bg-black text-white rounded-full font-semibold hover:bg-gray-800 transition"
    >
      {text}
    </button>
  );
}
