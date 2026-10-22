import { httpsCallable } from "firebase/functions";
import { FUNCTION } from "../firebase/init";

async function callAPI(name: string, param?: object) {
  const API = httpsCallable(FUNCTION, name);

  const result = await API(param);
  const data = result.data;

  return data;
}

export { callAPI };
