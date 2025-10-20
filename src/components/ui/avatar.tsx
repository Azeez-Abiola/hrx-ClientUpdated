import { Avatar } from "@chakra-ui/react";

interface AvatarProps {
  initials: string;
  src: string;
  alt?: string;
  size?: "sm" | "md" | "lg" | "xl" | "2xl" | "2xs" | "xs" | "full";
  w?: string | number;
  h?: string | number;
}

export const UseAvatar = ({ initials, src, alt, w, h, size }: AvatarProps) => (
  <Avatar.Root width={w} height={h} size={size}>
    <Avatar.Fallback name={initials} />
    <Avatar.Image src={src} alt={alt} />
  </Avatar.Root>
)