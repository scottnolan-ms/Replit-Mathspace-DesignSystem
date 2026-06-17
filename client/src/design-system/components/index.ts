import "./components.css";

/* ---- DS components (Figma source of truth) ---- */
export { Icon } from "./icon";
export type { IconProps } from "./icon";
export { Button } from "./button";
export type { ButtonProps, ButtonVariant, ButtonSize } from "./button";
export { IconButton } from "./icon-button";
export type { IconButtonProps, IconButtonVariant } from "./icon-button";
export { Chip } from "./chip";
export type { ChipProps, ChipIntent } from "./chip";
export { Input } from "./input";
export type { InputProps } from "./input";
export { Menu, MenuItem } from "./menu";
export type { MenuProps, MenuItemProps } from "./menu";
export { Pill } from "./pill";
export type { PillProps, PillIntent } from "./pill";

/* ---- Convenience extras (NOT part of the DS) ---- */
export { Badge } from "./badge";
export type { BadgeProps, BadgeIntent } from "./badge";
export { Card, CardHeader, CardBody, CardFooter } from "./card";
export type { CardProps, CardElevation } from "./card";
export { Toast } from "./toast";
export type { ToastProps, ToastIntent } from "./toast";
