import axios from "axios";

const BASE_URL = "http://localhost:8000/api"; // change to your backend's port/URL

const api = axios.create({
    baseURL: BASE_URL,
});

export const registerRequest = async ( name, email, password ) => {
  const response = await api.post("/register",{ 
    name, 
    email, 
    password,
  });
  return response.data;

}

export const loginRequest = async(email, password) => {
  console.log("API EMAIL:", email);
  console.log("API PASSWORD:", password);

  const response = await api.post("/login", {
    email,
    password,
  });
  return response.data; // expected: { token, user }
}

// Summaries
export const getSummaries = async () => {
  const response = await api.get("/summaries");
  return response.data;
};

// Flashcards
export const getFlashcards = async () => {
  const response = await api.get("/flashcards");
  return response.data;
};

// Chat
export const sendMessage = async (message) => {
  const response = await api.post("/chat", { message });
  return response.data;
};

// PDF upload
export const uploadPDFRequest = async (file,) => {
  const formData = new FormData();
  formData.append("file", file);

  const token = localStorage.getItem("token");

  const response = await fetch (`${BASE_URL}/document/upload`, {
    method:"POST",
    headers: {Authorization:`Bearer ${token}`},
    body: formData,

});
const data = await response.json();
  if (!response.ok) throw new Error(data.message || "Upload failed");
  return data;
};

export default api;