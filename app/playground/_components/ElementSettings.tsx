import { SwatchBook } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const ElementSettings = () => {
  return (
    <div className="p-4 w-96 shadow">
      <h2 className="flex gap-2 items-center font-bold">
        <SwatchBook /> Settings
      </h2>
      <label className="text-sm">Font Size</label>
      <Select>
        <SelectTrigger className="w-full">
          <SelectValue placeholder="Select Size" />
        </SelectTrigger>
        <SelectContent>
          {[...Array(53)].map((item, index) => (
            <SelectItem value={index + 12 + "px"} key={index}>
              {index + 12}px
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
};

export default ElementSettings;
