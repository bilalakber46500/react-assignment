
function Button({ text, bgColor }) {
  return (
    <button
      className={`${bgColor} text-white px-4 py-2 rounded-md hover:opacity-80 transition`}
    >
      {text}
    </button>
  );
}

export default Button;