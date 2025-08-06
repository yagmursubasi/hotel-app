import { useMutation } from "@tanstack/react-query";
import type { FC } from "react";
import { removePlace } from "../../utils/service";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

interface ButtonProps {
  id: string;
}

const Button: FC<ButtonProps> = ({ id }) => {
  const navigate = useNavigate();
  const { isPending, mutate } = useMutation({
    mutationKey: ["removePlace"],
    mutationFn: async () => {
      removePlace(id);
    },
    onSuccess: () => {
      toast.info("Başarıyla kaldırıldı");
      navigate("/");
    },
    onError: () => {
      toast.error("Kaldırma işlemi başarısız oldu");
    },
  });
  return (
    <div className="flex justify-end my-5">
      <button
        disabled={isPending}
        onClick={() => mutate()}
        className="border border-zinc-300 py-1 px-4 rounded-md transition hover:bg-zinc-100 active:bg-zinc-200 cursor-pointer"
      >
        Kaldır
      </button>
    </div>
  );
};

export default Button;
