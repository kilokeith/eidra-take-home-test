import { REMOTE_IMAGES_BASE_URL } from "@/data/constants";

// loading remote image
export const imageLoader = ({ src }: { src: string }) => {
  return `${REMOTE_IMAGES_BASE_URL}${src}`;
};
