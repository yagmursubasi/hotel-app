import type { FC } from "react";
import { FaArrowLeft } from "react-icons/fa";
import { Link } from "react-router-dom";

const Return: FC = () => {
  return (
    <div className="flex justify-between items-center mb-4">
      <Link
        to=".."
        className="text-blue-500 
         border p-2  rounded-md hover:bg-blue-100"
      >
        <FaArrowLeft />
      </Link>
    </div>
  );
};

export default Return;
