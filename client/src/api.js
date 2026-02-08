// api.js
import axios from 'axios'
// import { ACCESS_TOKEN } from './constants'

// create reusable axios instance
const api = axios.create({
  baseURL: import.meta.env.MODE === "development" ? "/api" //use proxy in dev
    : import.meta.env.VITE_API_URL, // use .env in production
})

// Req Interceptor runs before every request send
api.interceptors.request.use(
  (config) => {
    // grab access token from localstorage
    const token = localStorage.getItem("accessToken")

    // if token exist then attach it to authorization header
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }

    return config; // must return config imp
  },
  (error) => {
    // if request setup fails, reject
    return Promise.reject(error)
  }
)

export default api