import Button from "./Button";

function Card({ image, title, description, buttonText }) {
  return (
    <div className="max-w-sm bg-white rounded-xl shadow-md overflow-hidden p-4">
      <img
        src={image}
        alt={title}
        className="w-full h-48 object-cover rounded-md"
      />

      <h2 className="text-xl font-bold mt-4">{title}</h2>

      <p className="text-gray-600 mt-2">{description}</p>

      <div className="mt-4">
        <Button text={buttonText} bgColor="bg-green-500" />
      </div>
    </div>
  );
}

export default Card;

