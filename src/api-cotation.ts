import axios, { Axios } from "axios";

export async function ApiCotationCall(coinsOptions: string[]) {
  const coins = coinsOptions.join(",");
  const response = await axios.get(
    `https://economia.awesomeapi.com.br/json/last/${coins}`
  );
  return response.data;
}

