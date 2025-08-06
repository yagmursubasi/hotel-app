import type { FC } from "react";

interface RatingProps {
  data: number;
  expend?: boolean;
}

const Rating: FC<RatingProps> = ({ data, expend }) => {
  const color =
    data >= 4.5
      ? "bg-blue-500"
      : data >= 4
      ? "bg-green-500"
      : data >= 3
      ? "bg-yellow-500"
      : "bg-red-500";

  const text =
    data >= 4.5 ? "Çok İyi" : data >= 4 ? "İyi" : data >= 3 ? "Orta" : "Kötü";

  return (
    <div>
      <span className={`${color} p-2 rounded-lg text-white font-bold w-fit   `}>
        {data}
      </span>
      {expend && <span className="font-semibold text-lg ms-2">{text}</span>}
    </div>
  );
};

export default Rating;
