export { Tokens, color, radius, shadow, spacing, default as tokens, typography } from './tokens.js';
import * as react from 'react';
import { HTMLAttributes, ButtonHTMLAttributes, ReactNode, InputHTMLAttributes } from 'react';

interface IconProps extends Omit<HTMLAttributes<HTMLSpanElement>, "children"> {
    /** Material Symbols (Rounded) glyph name, e.g. "search", "check", "home". */
    name: string;
    /** Fill axis — off by default, turn on for selected / complete / active states. */
    fill?: boolean;
    /** Weight axis (100–700). DS default is 400. */
    weight?: number;
    /** Grade axis (-50–200). */
    grade?: number;
    /** Optical size axis (20–48). DS default is 24. */
    opticalSize?: number;
    /** Rendered glyph size in px. When omitted, the host component's CSS sets it
     *  (button/chip/input/etc. each define their own); standalone falls back to 24. */
    size?: number;
}
/**
 * Icon — Google Material Symbols (Rounded). The Mathspace icon set is built on
 * Material Symbols (Rounded, weight 400, optical size 24, fill off by default;
 * fill on where relevant e.g. selected or complete). Bespoke Mathspace glyphs
 * (Coin, Milo, mastery/topic statuses, etc.) live as separate SVG assets.
 */
declare function Icon({ name, fill, weight, grade, opticalSize, size, className, style, ...rest }: IconProps): react.JSX.Element;

type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";
type ButtonSize = "sm" | "md" | "lg";
interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: ButtonVariant;
    size?: ButtonSize;
    leadingIcon?: ReactNode;
    trailingIcon?: ReactNode;
}
declare const Button: react.ForwardRefExoticComponent<ButtonProps & react.RefAttributes<HTMLButtonElement>>;

type IconButtonVariant = "ghost" | "primary" | "outline";
interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: IconButtonVariant;
    icon: ReactNode;
    "aria-label": string;
}
declare const IconButton: react.ForwardRefExoticComponent<IconButtonProps & react.RefAttributes<HTMLButtonElement>>;

type ChipIntent = "default" | "brand" | "success" | "warning" | "danger" | "info";
interface ChipProps extends HTMLAttributes<HTMLSpanElement> {
    intent?: ChipIntent;
    leadingIcon?: ReactNode;
    onDismiss?: () => void;
}
declare function Chip({ intent, leadingIcon, onDismiss, onClick, className, children, ...props }: ChipProps): react.JSX.Element;

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    leadingIcon?: ReactNode;
    trailingIcon?: ReactNode;
    invalid?: boolean;
    wrapClassName?: string;
}
declare const Input: react.ForwardRefExoticComponent<InputProps & react.RefAttributes<HTMLInputElement>>;

interface MenuProps extends HTMLAttributes<HTMLDivElement> {
}
declare function Menu({ className, children, ...props }: MenuProps): react.JSX.Element;
interface MenuItemProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    leadingIcon?: ReactNode;
    trailingIcon?: ReactNode;
    active?: boolean;
}
declare function MenuItem({ leadingIcon, trailingIcon, active, className, children, ...props }: MenuItemProps): react.JSX.Element;

type PillIntent = "brand" | "muted" | "success" | "danger" | "outline";
interface PillProps extends HTMLAttributes<HTMLSpanElement> {
    intent?: PillIntent;
    icon?: ReactNode;
}
/** Question Number Pill — a DS component (Gilroy ExtraBold, full-rounded). */
declare function Pill({ intent, icon, className, children, ...props }: PillProps): react.JSX.Element;

type BadgeIntent = "neutral" | "brand" | "success" | "warning" | "danger" | "info";
interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
    intent?: BadgeIntent;
    solid?: boolean;
    dot?: boolean;
    leadingIcon?: ReactNode;
}
declare function Badge({ intent, solid, dot, leadingIcon, className, children, ...props }: BadgeProps): react.JSX.Element;

type CardElevation = 0 | 1 | 2 | 3;
interface CardProps extends HTMLAttributes<HTMLDivElement> {
    elevation?: CardElevation;
    interactive?: boolean;
}
declare function Card({ elevation, interactive, className, children, ...props }: CardProps): react.JSX.Element;
declare function CardHeader({ className, children, ...props }: HTMLAttributes<HTMLDivElement>): react.JSX.Element;
declare function CardBody({ className, children, ...props }: HTMLAttributes<HTMLDivElement>): react.JSX.Element;
declare function CardFooter({ className, children, ...props }: HTMLAttributes<HTMLDivElement> & {
    children?: ReactNode;
}): react.JSX.Element;

type ToastIntent = "default" | "success" | "warning" | "danger" | "info";
interface ToastProps extends HTMLAttributes<HTMLDivElement> {
    intent?: ToastIntent;
    title: string;
    description?: string;
    icon?: ReactNode;
    onClose?: () => void;
}
declare function Toast({ intent, title, description, icon, onClose, className, ...props }: ToastProps): react.JSX.Element;

export { Badge, type BadgeIntent, type BadgeProps, Button, type ButtonProps, type ButtonSize, type ButtonVariant, Card, CardBody, type CardElevation, CardFooter, CardHeader, type CardProps, Chip, type ChipIntent, type ChipProps, Icon, IconButton, type IconButtonProps, type IconButtonVariant, type IconProps, Input, type InputProps, Menu, MenuItem, type MenuItemProps, type MenuProps, Pill, type PillIntent, type PillProps, Toast, type ToastIntent, type ToastProps };
