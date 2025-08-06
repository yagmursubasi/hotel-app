import type { FC } from "react";
import { Field, Form, Formik } from "formik";
import { initialValues, inputs } from "../../utils/constants";
import type { PlaceData } from "../../utils/types";
import { useMutation } from "@tanstack/react-query";
import { createPlace } from "../../utils/service";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const Create: FC = () => {
  const navigate = useNavigate();
  const { isPending, mutate } = useMutation({
    mutationKey: ["create"],
    mutationFn: (body: PlaceData) => createPlace(body),

    onSuccess: (place) => {
      toast.success("Başarıyla oluşturuldu!");
      navigate(`/place/${place.id}`);
    },
    onError: () => {
      toast.error("Bir hata oluştu, lütfen tekrar deneyin.");
    },
  });
  const onSubmit = (values: PlaceData) => {
    mutate(values);
  };
  return (
    <div className="container">
      <Formik initialValues={initialValues} onSubmit={onSubmit}>
        <Form className="max-w-2xl mx-auto space-y-5">
          {inputs.map((item, key) => {
            const isCheckbox = item.type !== "checkbox";
            return (
              <div className={isCheckbox ? "field" : "check-field"} key={key}>
                <label className="block mb-1 font-medium text-gray-700">
                  {item.label}{" "}
                </label>

                <Field
                  name={item.name}
                  type={item.type || "text"}
                  placeholder={item.placeholder}
                  className={isCheckbox ? "input" : "checkbox"}
                />
              </div>
            );
          })}
          <button
            disabled={isPending}
            type="submit"
            className="w-full my-5 bg-blue-500 text-white py-2 px-6 rounded hover:bg-blue-600 transition-colors"
          >
            {isPending ? "Yükleniyor..." : "Oluştur"}
          </button>
        </Form>
      </Formik>
    </div>
  );
};

export default Create;
