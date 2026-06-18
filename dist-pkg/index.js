import {
  color,
  radius,
  shadow,
  spacing,
  tokens,
  typography
} from "./chunk-XR6PFKC7.js";

// client/src/design-system/components/icon.tsx
import { jsx } from "react/jsx-runtime";
function Icon({
  name,
  fill = false,
  weight = 400,
  grade = 0,
  opticalSize = 24,
  size,
  className = "",
  style,
  ...rest
}) {
  const vars = {
    fontVariationSettings: `'FILL' ${fill ? 1 : 0}, 'wght' ${weight}, 'GRAD' ${grade}, 'opsz' ${opticalSize}`,
    ...size !== void 0 ? { fontSize: size } : {},
    ...style
  };
  return /* @__PURE__ */ jsx("span", { className: `material-symbols-rounded ms-icon ${className}`.trim(), "aria-hidden": "true", style: vars, ...rest, children: name });
}

// client/src/design-system/components/button.tsx
import { forwardRef } from "react";
import { jsx as jsx2, jsxs } from "react/jsx-runtime";
var Button = forwardRef(
  ({ variant = "primary", size = "md", leadingIcon, trailingIcon, className = "", children, ...props }, ref) => /* @__PURE__ */ jsxs(
    "button",
    {
      ref,
      className: `ms-btn ms-btn--${variant} ms-btn--${size} ${className}`.trim(),
      ...props,
      children: [
        leadingIcon,
        children != null && children !== false && /* @__PURE__ */ jsx2("span", { className: "ms-btn__label", children }),
        trailingIcon
      ]
    }
  )
);
Button.displayName = "Button";

// client/src/design-system/components/icon-button.tsx
import { forwardRef as forwardRef2 } from "react";
import { jsx as jsx3 } from "react/jsx-runtime";
var IconButton = forwardRef2(
  ({ variant = "ghost", icon, className = "", ...props }, ref) => /* @__PURE__ */ jsx3("button", { ref, className: `ms-icon-btn ms-icon-btn--${variant} ${className}`.trim(), ...props, children: icon })
);
IconButton.displayName = "IconButton";

// client/src/design-system/components/chip.tsx
import { jsx as jsx4, jsxs as jsxs2 } from "react/jsx-runtime";
function Chip({
  intent = "default",
  leadingIcon,
  onDismiss,
  onClick,
  className = "",
  children,
  ...props
}) {
  const intentClass = intent === "default" ? "" : `ms-chip--${intent}`;
  return /* @__PURE__ */ jsxs2(
    "span",
    {
      className: `ms-chip ${intentClass} ${className}`.trim(),
      "data-clickable": onClick ? "true" : void 0,
      onClick,
      ...props,
      children: [
        leadingIcon,
        children != null && children !== false && /* @__PURE__ */ jsx4("span", { className: "ms-chip__label", children }),
        onDismiss && /* @__PURE__ */ jsx4(
          "button",
          {
            type: "button",
            className: "ms-chip__dismiss",
            "aria-label": "Remove",
            onClick: (e) => {
              e.stopPropagation();
              onDismiss();
            },
            children: "\xD7"
          }
        )
      ]
    }
  );
}

// client/src/design-system/components/input.tsx
import { forwardRef as forwardRef3 } from "react";
import { jsx as jsx5, jsxs as jsxs3 } from "react/jsx-runtime";
var Input = forwardRef3(
  ({ label, leadingIcon, trailingIcon, invalid, className = "", wrapClassName = "", id, ...props }, ref) => {
    const control = /* @__PURE__ */ jsxs3("span", { className: `ms-input ${className}`.trim(), "data-invalid": invalid ? "true" : void 0, children: [
      leadingIcon,
      /* @__PURE__ */ jsx5("input", { ref, id, ...props }),
      trailingIcon
    ] });
    if (!label) return control;
    return /* @__PURE__ */ jsxs3("label", { className: `ms-field ${wrapClassName}`.trim(), htmlFor: id, children: [
      /* @__PURE__ */ jsx5("span", { className: "ms-field__label", children: label }),
      control
    ] });
  }
);
Input.displayName = "Input";

// client/src/design-system/components/menu.tsx
import { jsx as jsx6, jsxs as jsxs4 } from "react/jsx-runtime";
function Menu({ className = "", children, ...props }) {
  return /* @__PURE__ */ jsx6("div", { role: "menu", className: `ms-menu ${className}`.trim(), ...props, children });
}
function MenuItem({ leadingIcon, trailingIcon, active, className = "", children, ...props }) {
  return /* @__PURE__ */ jsxs4("button", { role: "menuitem", type: "button", className: `ms-menu-item ${className}`.trim(), "data-active": active ? "true" : void 0, ...props, children: [
    leadingIcon,
    /* @__PURE__ */ jsx6("span", { style: { flex: 1 }, children }),
    trailingIcon
  ] });
}

// client/src/design-system/components/pill.tsx
import { jsxs as jsxs5 } from "react/jsx-runtime";
function Pill({ intent = "brand", icon, className = "", children, ...props }) {
  const intentClass = intent === "brand" ? "" : `ms-pill--${intent}`;
  return /* @__PURE__ */ jsxs5("span", { className: `ms-pill ${intentClass} ${className}`.trim(), ...props, children: [
    icon,
    children
  ] });
}

// client/src/design-system/components/badge.tsx
import { jsxs as jsxs6 } from "react/jsx-runtime";
function Badge({
  intent = "neutral",
  solid = false,
  dot = false,
  leadingIcon,
  className = "",
  children,
  ...props
}) {
  return /* @__PURE__ */ jsxs6(
    "span",
    {
      className: `ms-badge ms-badge--${intent} ${solid ? "ms-badge--solid" : ""} ${dot ? "ms-badge--dot" : ""} ${className}`.trim(),
      ...props,
      children: [
        !dot && leadingIcon,
        !dot && children
      ]
    }
  );
}

// client/src/design-system/components/card.tsx
import { jsx as jsx7 } from "react/jsx-runtime";
function Card({ elevation = 0, interactive = false, className = "", children, ...props }) {
  const elevClass = elevation > 0 ? `ms-card--${elevation}` : "";
  return /* @__PURE__ */ jsx7(
    "div",
    {
      className: `ms-card ${elevClass} ${interactive ? "ms-card--interactive" : ""} ${className}`.trim(),
      ...props,
      children
    }
  );
}
function CardHeader({ className = "", children, ...props }) {
  return /* @__PURE__ */ jsx7("div", { className: `ms-card__header ${className}`.trim(), ...props, children });
}
function CardBody({ className = "", children, ...props }) {
  return /* @__PURE__ */ jsx7("div", { className: `ms-card__body ${className}`.trim(), ...props, children });
}
function CardFooter({ className = "", children, ...props }) {
  return /* @__PURE__ */ jsx7("div", { className: `ms-card__footer ${className}`.trim(), ...props, children });
}

// client/src/design-system/components/toast.tsx
import { jsx as jsx8, jsxs as jsxs7 } from "react/jsx-runtime";
function Toast({
  intent = "default",
  title,
  description,
  icon,
  onClose,
  className = "",
  ...props
}) {
  const intentClass = intent === "default" ? "" : `ms-toast--${intent}`;
  return /* @__PURE__ */ jsxs7("div", { role: "status", className: `ms-toast ${intentClass} ${className}`.trim(), ...props, children: [
    icon && /* @__PURE__ */ jsx8("span", { className: "ms-toast__icon", children: icon }),
    /* @__PURE__ */ jsxs7("div", { className: "ms-toast__content", children: [
      /* @__PURE__ */ jsx8("div", { className: "ms-toast__title", children: title }),
      description && /* @__PURE__ */ jsx8("div", { className: "ms-toast__desc", children: description })
    ] }),
    onClose && /* @__PURE__ */ jsx8("button", { type: "button", className: "ms-toast__close", "aria-label": "Dismiss", onClick: onClose, children: "\xD7" })
  ] });
}
export {
  Badge,
  Button,
  Card,
  CardBody,
  CardFooter,
  CardHeader,
  Chip,
  Icon,
  IconButton,
  Input,
  Menu,
  MenuItem,
  Pill,
  Toast,
  color,
  radius,
  shadow,
  spacing,
  tokens,
  typography
};
//# sourceMappingURL=index.js.map