// Telefonu okunur yazar: "+905059841711" → "0505 984 17 11". Türkiye dışı numaraları olduğu gibi bırakır.
export function formatPhone(phone: string): string {
  const d = phone.replace(/\D/g, "").replace(/^90(?=\d{10}$)/, "0");
  return /^0\d{10}$/.test(d) ? `${d.slice(0, 4)} ${d.slice(4, 7)} ${d.slice(7, 9)} ${d.slice(9)}` : phone;
}
