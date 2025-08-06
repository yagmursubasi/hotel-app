import type { FC } from "react";

interface ErrorProps {
  info?: Error;
  refetch?: () => void;
}

const Error: FC<ErrorProps> = ({ info, refetch }) => {
  return (
    <div>
      <div className="mt-20 bg-red-500 text-white p-4 rounded-lg font-semibold text-center">
        <p>Üzgünüz beklenmedik bir sorun oluştu.</p>
        <p>{info?.message} </p>
      </div>
      <div className="flex justify-center my-10">
        <button
          className="border border-zinc-200 hover:bg-zinc-200 px-4 py-1 rounded-md"
          onClick={refetch}
        >
          Tekrar Dene
        </button>
      </div>
    </div>
  );
};

export default Error;
