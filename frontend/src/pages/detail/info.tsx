import type { FC } from "react";
import type { Place } from "../../utils/types";
import Rating from "../../components/card/rating";

interface InfoProps {
  place: Place;
}

const Info: FC<InfoProps> = ({ place }) => {
  return (
    <div className="flex my-6 justify-between">
      <div>
        <h1 className="text-2xl lg:text-3xl font-bold"> {place.name}</h1>
        <p className="text-zinc-600">{place.description} </p>
      </div>
      <div>
        <Rating data={place.rating} expend />
      </div>
    </div>
  );
};

export default Info;
