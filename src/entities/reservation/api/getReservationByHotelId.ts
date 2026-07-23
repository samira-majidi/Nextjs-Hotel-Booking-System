export async function getReservationsByHotel(hotelId: string | number, token: string) {
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/reservations/hotel/${hotelId}`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    cache: 'no-store', // گرفتن دیتای به‌روز در هر درخواست
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch reservations for hotel ${hotelId}`);
  }

  return response.json();
}
