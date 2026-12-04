import axios from "axios";
import { Statsheet, Toast, Player, PlayerDetails, AdminRequest } from "./types";
import { base_url } from "./toastiesActions";

const pantry_url = `${base_url}/pantry`;

export const addPlayer = async (player: PlayerDetails) => {
  const response = await axios
    .post(`${pantry_url}/player`, player)
    .catch((reason) => {
      console.log(`an error occured: ${reason}`);
      return;
    });
  return response?.status === 201;
};

export const getPlayers = async (since?: number) => {
  const url = since
    ? `${pantry_url}/players?since=${since}`
    : `${pantry_url}/players`;
  const response = await axios.get(url).catch((reason) => {
    console.log(`an error occured: ${reason}`);
    return;
  });
  return response?.data as Player[];
};

export const getToasts = async () => {
  const response = await axios.get(`${pantry_url}/toasts`).catch((reason) => {
    console.log(`an error occured: ${reason}`);
    return;
  });
  return response?.data as Toast[];
};

export const getStatsByToast = async (toast: string) => {
  const response = await axios
    .get(`${pantry_url}/stats/${toast}`)
    .catch((reason) => {
      console.log(`an error occured: ${reason}`);
      return;
    });
  return response?.data as Statsheet[];
};

export const getAllStats = async () => {
  const response = await axios.get(`${pantry_url}/stats`).catch((reason) => {
    console.log(`an error occured: ${reason}`);
    return;
  });
  return response?.data as Statsheet[];
};

export const enablePlayerCreation = async (request: AdminRequest<null>) => {
  const response = await axios
    .post(`${pantry_url}/pc_enable`, request)
    .catch((reason) => {
      console.log(`an error occured: ${reason}`);
      return;
    });
  return response?.data.allowed;
};

export const checkPlayerCreation = async () => {
  const response = await axios.get(`${pantry_url}/pc_enabled`).catch((reason) => {
    console.log(`an error occured: ${reason}`);
    return;
  });
  return response?.data.allowed;
};
