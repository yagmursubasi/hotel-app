import type { FC } from "react";

interface ImagesProps {
  image: string;
}

const Images: FC<ImagesProps> = ({ image }) => {
  return (
    <div className="grid  lg:grid-cols-2 gap-4 mt-4 w-full">
      <div className="w-full  ">
        <img src={image} className="rounded-lg object-cover size-full" />
      </div>
      <div className="grid grid-cols-2 gap-4 ">
        <img
          src="/image-2.jpeg"
          className="object-cover rounded-lg size-full  "
        />

        <img
          src="/image-5.jpg"
          className="object-cover rounded-lg size-full  "
        />
        <img
          src="/image-1.jpeg"
          className="object-cover rounded-lg  size-full   "
        />

        <img
          src="/image-4.jpeg"
          className="object-cover rounded-lg size-full  "
        />
      </div>
    </div>
  );
};

export default Images;
