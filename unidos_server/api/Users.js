import { cors } from "../functions/cors.js";
import { getUser, setUser, setDeleteUse } from "../functions/Users.js"
const CODIGO_ELIMINAR = 1960
export default async function handler(req, res) {
  await cors(req, res)
  if (req.method === "OPTIONS") {
    return;
  }
  if (req.method === "GET") {
    return await getUser(req, res);
  }
  if (req.method === "POST") {
    return await setUser(req, res)
  }

  if (req.method === "DELETE") {
    return {res:"hol mundo"}
    if (parseInt(req.headers.CODIGO) === CODIGO_ELIMINAR) {
      return await setDeleteUse(req, res)
    }

  }

}