import { httpStatus, sendJsonSuccess } from "../helpers/response.helper";
import score from "../service/score.service";
import { NextFunction, Request, Response } from "express";

const createScore = (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = score.tinhBangDiem(req.body);
    sendJsonSuccess(
      res,
      result,
      httpStatus.OK.statusCode,
      "Tính điểm thành công"
    );
  } catch (error) {
    next(error);
  }
};

export default { createScore };
