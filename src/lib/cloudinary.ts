import { v2 as cloudinary } from 'cloudinary';

cloudinary.config({
    cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
    secure: true,
});

export default cloudinary;

/**
 * Uploads an image to Cloudinary with optimization.
 * 
 * @param fileUri - Base64 or URL of the image
 * @param folder - Cloudinary folder (e.g. 'vehicles', 'agencies')
 */
export async function uploadImage(fileUri: string, folder: string) {
    try {
        const result = await cloudinary.uploader.upload(fileUri, {
            folder: `rentnowpk/${folder}`,
            resource_type: 'auto',
            transformation: [
                { width: 1200, height: 800, crop: 'limit' },
                { quality: 'auto', fetch_format: 'auto' },
            ],
        });
        return {
            url: result.secure_url,
            publicId: result.public_id,
        };
    } catch (error) {
        console.error('Cloudinary Upload Error:', error);
        throw error;
    }
}

/**
 * Deletes an image from Cloudinary
 */
export async function deleteImage(publicId: string) {
    try {
        await cloudinary.uploader.destroy(publicId);
        return true;
    } catch (error) {
        console.error('Cloudinary Delete Error:', error);
        return false;
    }
}
