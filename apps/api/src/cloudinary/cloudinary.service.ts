import { Injectable } from '@nestjs/common';
import type { UploadApiResponse } from 'cloudinary';
import { v2 } from 'cloudinary';
import toStream = require('buffer-to-stream');

@Injectable()
export class CloudinaryService {
  static uploadImage(_file: Express.Multer.File) {
    throw new Error('Method not implemented.');
  }
  async uploadImage(file: {
    buffer: Buffer;
  }): Promise<UploadApiResponse> {
    return new Promise((resolve, reject) => {
      const upload = v2.uploader.upload_stream((error, result) => {
        if (error) {
          reject(error);
          return;
        }
        if (!result) {
          reject(new Error('No result from Cloudinary upload'));
          return;
        }
        resolve(result);
      });
      toStream(file.buffer).pipe(upload);
    });
  }
}
