import {
  SiExpress,
  SiJavascript,
  SiMongodb,
  SiMysql,
  SiPython,
  SiReact,
} from "react-icons/si";
import { Binary, GitBranch } from "lucide-react";

export type AnyTechIconKey =
  | "python"
  | "javascript"
  | "react"
  | "express"
  | "mysql"
  | "mongodb"
  | "dsa"
  | "ds"
  | "algo";

interface TechIconProps {
  icon: AnyTechIconKey;
  className?: string;
}

export function TechIcon({ icon, className = "h-5 w-5" }: TechIconProps) {
  switch (icon) {
    case "python":
      return <SiPython className={`${className} text-[#3776AB]`} aria-hidden="true" />;
    case "javascript":
      return (
        <SiJavascript
          className={`${className} rounded-[3px] bg-[#1C1009] text-[#F7DF1E]`}
          aria-hidden="true"
        />
      );
    case "react":
      return <SiReact className={`${className} text-[#00A8CC]`} aria-hidden="true" />;
    case "express":
      return <SiExpress className={`${className} text-[#1C1009]`} aria-hidden="true" />;
    case "mysql":
      return <SiMysql className={`${className} text-[#00758F]`} aria-hidden="true" />;
    case "mongodb":
      return <SiMongodb className={`${className} text-[#13AA52]`} aria-hidden="true" />;
    case "ds":
    case "dsa":
      return <GitBranch className={`${className} text-[#F58A1F]`} aria-hidden="true" />;
    case "algo":
      return <Binary className={`${className} text-[#41230F]`} aria-hidden="true" />;
  }
}
