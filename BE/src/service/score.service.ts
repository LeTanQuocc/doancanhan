interface IScoreInput {
  toan: number;
  van: number;
  anh: number;
}

interface IScoreResult extends IScoreInput {
  diem_tb: number;
  xep_loai: string;
}

const calculateAverage = ({ toan, van, anh }: IScoreInput): number => {
  return Number(((toan + van + anh) / 3).toFixed(2));
};

const classify = (
  toan: number,
  van: number,
  anh: number,
  diem_tb: number
): string => {
  if (diem_tb >= 8 && toan >= 6.5 && van >= 6.5 && anh >= 6.5) return "Giỏi";
  if (diem_tb >= 6.5 && toan >= 5 && van >= 5 && anh >= 5) return "Khá";
  if (diem_tb >= 5) return "Trung bình";
  return "Yếu";
};

const tinhBangDiem = (data: IScoreInput): IScoreResult => {
  const { toan, van, anh } = data;

  if ([toan, van, anh].some((d) => d < 0 || d > 10)) {
    throw new Error("Điểm phải nằm trong khoảng 0 - 10");
  }

  const diem_tb = calculateAverage({ toan, van, anh });
  const xep_loai = classify(toan, van, anh, diem_tb);

  return { toan, van, anh, diem_tb, xep_loai };
};

export default {
  tinhBangDiem,
};
