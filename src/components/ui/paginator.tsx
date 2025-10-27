import { Flex, HStack } from "@chakra-ui/react";
import { LuArrowLeft, LuArrowRight } from "react-icons/lu";
import { Button } from "./button";
import { cn } from "@/utils/lib";

type PaginatorProps = {
  current: number;
  total: number;
  onChange: (page: number) => void;
  maxButtons?: number; // optional window size
};

const makeWindow = (current: number, total: number, max = 6) => {
  if (total <= max) return Array.from({ length: total }, (_, i) => i + 1);
  const half = Math.floor(max / 2);
  let start = Math.max(1, current - half);
  let end = start + max - 1;
  if (end > total) {
    end = total;
    start = Math.max(1, end - max + 1);
  }
  return Array.from({ length: end - start + 1 }, (_, i) => start + i);
};

export function Paginator({ current, total, onChange, maxButtons = 6 }: PaginatorProps) {
  if (total <= 1) return null;
  const pages = makeWindow(current, total, maxButtons);

  return (
    <Flex align="center" justify="space-between" mt={10}>
      <Button
        disabled={current <= 1}
        onClick={() => onChange(current - 1)}
        variant="outline"
        icon={<LuArrowLeft size={18} />}
        iconPosition="left"
      >
        Previous
      </Button>

      <HStack gap={4}>
        {pages.map((p) => (
          <Button
            key={p}
            onClick={() => onChange(p)}
            className={cn(
              "px-3 py-2 rounded-lg text-[15px] font-medium",
              p === current
                ? "bg-[#F2F4F7] text-[#101828]"
                : "text-[#344054] hover:bg-[#F2F4F7]"
            )}
            aria-current={p === current ? "page" : undefined}
          >
            {p}
          </Button>
        ))}
      </HStack>

      <Button
        disabled={current >= total}
        onClick={() => onChange(current + 1)}
        variant="outline"
        icon={<LuArrowRight size={18} />}
        iconPosition="right"
      >
        Next
      </Button>
    </Flex>
  );
}