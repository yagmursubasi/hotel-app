import type { FC } from "react";
import { getPlaces } from "../../utils/service";
import { useQuery } from "@tanstack/react-query";
import type { Place } from "../../utils/types";
import { sortOptions } from "../../utils/constants";

import { useSearchParams } from "react-router-dom";

const Filter: FC = () => {
  const [params, setParams] = useSearchParams();

  //UseQuery'yi 2.kez bu sayfada çağırıyoruz ama  api'a istek atılmıyor çünkü api'a sadece bir kez istek gidiyor ve gelen veriler önbellekte tutuluyor. Böylelikle sonradan yapılan isteklerde önbellekten veriler alınıyor ve performans artışı sağlanıyor.
  const { isLoading, error, data } = useQuery<Place[]>({
    queryKey: ["places"],
    queryFn: () => getPlaces(Object.fromEntries(params.entries())),
  });
  //Sadece konum isimlerinden oluşan bir dizi oluştur
  const location = [...new Set(data?.map((i) => i.location))];
  //url'e parametre ekleyen fonksiyon
  const handleChange = (name: string, value: string): void => {
    params.set(name, value);
    setParams(params);
  };
  console.log(location);
  return (
    <form className="lg:mt-20 flex flex-col gap-4 lg:gap-10">
      <div className="field">
        <label>Nereye</label>
        {!isLoading ? (
          <select
            className="input"
            onChange={(e) => handleChange("location", e.target.value)}
            value={params.get("location") || ""}
          >
            <option value="">Seçiniz</option>
            {location.map((i, key) => (
              <option key={key} value={i}>
                {i}
              </option>
            ))}
          </select>
        ) : (
          <div className="h-[31px] " />
        )}
      </div>
      <div className="field">
        <label>Konaklama yeri adına göre ara</label>
        <input
          type="text"
          placeholder="örn:Seaside Villa"
          className="input"
          onChange={(e) => handleChange("title", e.target.value)}
          value={params.get("title") || ""}
        />
      </div>
      <div className="field">
        <label>Sırala</label>
        <select
          className="input"
          onChange={(e) => handleChange("order", e.target.value)}
          value={params.get("order") || ""}
        >
          {sortOptions.map((i, key) => (
            <option key={key} value={i.value}>
              {i.label}{" "}
            </option>
          ))}
        </select>
      </div>
      <div className="flex justify-end">
        <button
          type="reset"
          className="bg-blue-500 p-1 px-4 text-white rounded-md w-fit"
          onClick={() => setParams({})}
        >
          Filtereleri Temizle
        </button>
      </div>
    </form>
  );
};

export default Filter;
