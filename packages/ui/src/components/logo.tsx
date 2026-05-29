import { type ComponentProps } from "solid-js"

export const Mark = (props: { class?: string }) => {
  return (
    <svg
      data-component="logo-mark"
      classList={{ [props.class ?? ""]: !!props.class }}
      viewBox="0 0 16 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path data-slot="logo-logo-mark-shadow" d="M12 16H4V8H12V16Z" fill="var(--icon-weak-base)" />
      <path data-slot="logo-logo-mark-o" d="M12 4H4V16H12V4ZM16 20H0V0H16V20Z" fill="var(--icon-strong-base)" />
    </svg>
  )
}

export const Splash = (props: Pick<ComponentProps<"svg">, "ref" | "class">) => {
  return (
    <svg
      ref={props.ref}
      data-component="logo-splash"
      classList={{ [props.class ?? ""]: !!props.class }}
      viewBox="0 0 80 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M60 80H20V40H60V80Z" fill="var(--icon-base)" />
      <path d="M60 20H20V80H60V20ZM80 100H0V0H80V100Z" fill="var(--icon-strong-base)" />
    </svg>
  )
}

export const Logo = (props: { class?: string }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 144 42"
      fill="none"
      classList={{ [props.class ?? ""]: !!props.class }}
    >
      <g>
        {/* H */}
        <path d="M18 30H6V24H18V30Z" fill="var(--icon-weak-base)" />
        <path d="M24 36H0V6H24V36ZM18 6H6V18H18V6ZM18 24H6V36H18V24Z" fill="var(--icon-base)" />

        {/* A */}
        <path d="M48 30H36V24H48V30Z" fill="var(--icon-weak-base)" />
        <path d="M54 36H30V6H54V36ZM48 12H36V18H48V12ZM48 24H36V36H48V24Z" fill="var(--icon-base)" />

        {/* R */}
        <path d="M78 30H66V24H78V30Z" fill="var(--icon-weak-base)" />
        <path d="M84 36H78V24H66V36H60V6H84V36ZM78 12H66V18H78V12Z" fill="var(--icon-strong-base)" />

        {/* U */}
        <path d="M108 30H96V24H108V30Z" fill="var(--icon-weak-base)" />
        <path d="M114 36H90V6H96V30H108V6H114V36Z" fill="var(--icon-strong-base)" />

        {/* S */}
        <path d="M138 30H126V24H138V30Z" fill="var(--icon-weak-base)" />
        <path d="M144 36H120V6H144V36ZM144 12H126V18H144V12ZM138 24H120V30H138V24Z" fill="var(--icon-strong-base)" />
      </g>
    </svg>
  )
}
