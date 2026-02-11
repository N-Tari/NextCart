import { RAPID_API_KEY, RAPID_API_PRODUCTS_URL, RAPID_API_HOST } from "../constants/rapidApi";

export async function getEcommerceProducts() {
  try {
    const res = await fetch(RAPID_API_PRODUCTS_URL, {
      method: "GET",
      headers: {
        "x-rapidapi-host": RAPID_API_HOST,
        "x-rapidapi-key": RAPID_API_KEY,
      },
    });

    const data = await res.json();
    console.log("Ecommerce API response:", data);


    return Array.isArray(data) ? data : [data]; 
  } catch (err) {
    console.error("RapidAPI products fetch error:", err);
    return [];
  }
}
