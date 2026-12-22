export type Certificate = {
  title: string;
  issuer: string;
  date: string;
  image: string;
  category?: string;
  credentialUrl?: string;
};

// Add real completed credentials after uploading images to /public/assets/certificates/.
export const certificates: Certificate[] = [];
