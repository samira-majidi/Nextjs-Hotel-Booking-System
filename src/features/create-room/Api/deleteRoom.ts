import api from "@/shared/services/Api";

export async function deleteRoom(roomId: string | number): Promise<void> {
  
  await api.delete(`/rooms/${roomId}`);
}
