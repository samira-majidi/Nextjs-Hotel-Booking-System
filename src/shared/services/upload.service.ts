import api from "./Api";

export const uploadFile = async (file: File): Promise<string> => {
  const formData = new FormData();
  formData.append('file', file);

  try {
    const response = await api.post('/uploads/file', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      }
    });

    // 👇 این لاگ رو اضافه کن تا دقیقاً ببینیم ساختار چیه
    console.log("🔥 Raw Response:", response); 

    return response.data.data.id;
  } catch (error) {
    console.error('Upload Error:', error);
    throw error;
  }
};
