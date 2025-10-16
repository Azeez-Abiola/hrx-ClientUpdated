import { Avatar } from "@chakra-ui/react";

interface AvatarProps {
  initials: string;
  src: string;
  size?: "sm" | "md" | "lg" | "xl" | "2xl" | "2xs" | "xs" | "full";
  w?: string | number;
  h?: string | number;
}

export const UseAvatar = ({ initials, src, w, h, size }: AvatarProps) => (
  <Avatar.Root width={w} height={h} size={size}>
    <Avatar.Fallback name={initials} />
    <Avatar.Image src={src} />
  </Avatar.Root>
)