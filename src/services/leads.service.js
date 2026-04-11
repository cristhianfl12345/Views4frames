import axios from 'axios'

const API = "https://throng-munchkin-october.ngrok-free.dev/api"

// 🔹 helper para evitar repetir lógica
const getAuthConfig = () => {

  const params = new URLSearchParams(window.location.search)
  const embedKey = params.get("embedKey")

  // 🟢 MODO EMBED
  if (embedKey) {
    return {
      headers: {},
      paramsExtra: {
        embedKey
      }
    }
  }

  // 🔒 MODO NORMAL
  const user = JSON.parse(localStorage.getItem("user"))

  if (!user || !user.token) {
    throw new Error("Usuario no autenticado")
  }

  return {
    headers: {
      Authorization: `Bearer ${user.token}`
    },
    paramsExtra: {}
  }
}

// ✅ GET LEADS
export const getLeads = async (fecha, idCamp, iniCampania) => {

  const { headers, paramsExtra } = getAuthConfig()

  const res = await axios.get(`${API}/leads`, {
    params: {
      idCamp: Number(idCamp),
      iniCampania: iniCampania || null,
      fechaIngreso: fecha,
      ...paramsExtra
    },
    headers
  })

  return res.data
}


// ✅ GET SUBCAMPAÑAS
export const getSubcampanias = async (idCamp) => {

  const { headers, paramsExtra } = getAuthConfig()

  const res = await axios.get(
    `${API}/leads/subcampanias/${idCamp}`,
    {
      params: {
        ...paramsExtra
      },
      headers
    }
  )

  return res.data
}


// GET VISTAS POR CAMPAÑA
export const getVistasCampana = async (idCamp) => {

  const { headers, paramsExtra } = getAuthConfig()

  const res = await axios.get(
    `${API}/leads/vistas/${idCamp}`,
    {
      params: {
        ...paramsExtra
      },
      headers
    }
  )

  return res.data
}