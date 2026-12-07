import type { SVGProps } from "react";

export type BallTennisOutline18Props = SVGProps<SVGSVGElement> & {
  strokeWidth?: number | string;
};

export function BallTennisOutline18({
  strokeWidth = 1.5,
  ...props
}: BallTennisOutline18Props) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 18 18" {...props}><path d="M9.348,1.76c.093,1.969-.612,3.969-2.115,5.472-1.504,1.504-3.503,2.209-5.472,2.115" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth} data-color="color-2"></path><path d="M16.24,8.652c-1.969-.093-3.969,.612-5.472,2.115s-2.209,3.503-2.115,5.472" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth} data-color="color-2"></path><circle cx="9" cy="9" r="7.25" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth}></circle></svg>
  );
}
