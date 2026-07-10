import { heroApi } from "../api/hero.api";
import type { SummaryInformationResponse } from "../types/summary-information.response";

export const getSummaryAction = async () => {
  const response = (await heroApi.get<SummaryInformationResponse>("/summary"))
    .data;

  return response;
};
