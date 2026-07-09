import { ChevronLeft, ChevronRight, MoreHorizontal } from "lucide-react";
import { Button } from "../ui/button";

interface Props {
  totalPages: number;
}

const page = 2;

export const CustomPagination = ({ totalPages }: Props) => {
  return (
    <div className="flex items-center justify-center space-x-2">
      <Button variant="outline" size="sm" disabled={page === 1}>
        <ChevronLeft className="h-4 w-4" />
        Previous
      </Button>

      {Array.from({ length: totalPages }).map((_, index) => (
        <Button
          key={index}
          variant={page === index + 1 ? "default" : "outline"}
          disabled={page === totalPages}
          size="sm"
        >
          {index + 1}
        </Button>
      ))}

      <Button variant="outline" size="sm">
        Next
        <ChevronRight className="h-4 w-4" />
      </Button>
    </div>
  );
};
