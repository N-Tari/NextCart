import { RAPID_API_KEY, RAPID_API_PRODUCTS_URL } from "../constants/rapidApi";

export async function getEcommerceProducts() {
  try {
    const res = await fetch(RAPID_API_PRODUCTS_URL, {
      method: "GET",
      headers: {
        "x-rapidapi-host": "ecommerce-products.p.rapidapi.com",
        "x-rapidapi-key": RAPID_API_KEY,
      },
    });

    const data = await res.json();
    console.log("Ecommerce API response:", data);

    // now data should be an array of products
    return Array.isArray(data) ? data : [data]; 
  } catch (err) {
    console.error("RapidAPI products fetch error:", err);
    return [];
  }
}
