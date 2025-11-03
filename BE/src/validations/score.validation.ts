import * as yup from "yup";

// -------------------------
// 🔹 Schema: nhập điểm 3 môn Toán – Văn – Anh
// -------------------------
const createScoreSchema = yup
  .object({
    body: yup
      .object({
        toan: yup
          .number()
          .typeError("Điểm Toán phải là số")
          .min(0, "Điểm Toán không được nhỏ hơn 0")
          .max(10, "Điểm Toán không được lớn hơn 10")
          .required("Vui lòng nhập điểm Toán"),
        van: yup
          .number()
          .typeError("Điểm Văn phải là số")
          .min(0, "Điểm Văn không được nhỏ hơn 0")
          .max(10, "Điểm Văn không được lớn hơn 10")
          .required("Vui lòng nhập điểm Văn"),
        anh: yup
          .number()
          .typeError("Điểm Anh phải là số")
          .min(0, "Điểm Anh không được nhỏ hơn 0")
          .max(10, "Điểm Anh không được lớn hơn 10")
          .required("Vui lòng nhập điểm Anh"),
      })
      .required(),
  })
  .required();

export default {
  createScoreSchema,
};
