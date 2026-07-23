import { useMutation } from '@tanstack/react-query';

import { uploadFile } from '../services/upload.service';

export const useAutoUpload = () => {
  return useMutation({
    mutationFn: (file: File) => uploadFile(file),
  });
};
