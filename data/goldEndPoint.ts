export async function getGoldData(): Promise<number> {
  const newresponse = await fetch("https://api.gold-api.com/price/XAU");

  const json = await newresponse.json();
  return json.price;
}
