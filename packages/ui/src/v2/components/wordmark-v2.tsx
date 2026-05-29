import { createUniqueId, type ComponentProps } from "solid-js"

export function WordmarkV2(props: Pick<ComponentProps<"svg">, "class">) {
  const filter = createUniqueId()
  const mask = createUniqueId()
  const maskGradient = createUniqueId()

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 443.077 129.001"
      fill="none"
      preserveAspectRatio="none"
      classList={{ [props.class ?? ""]: !!props.class }}
    >
      <g opacity="0.16" filter={`url(#${filter})`} mask={`url(#${mask})`}>
        {/* H */}
        <path
          opacity="0.7"
          d="M73.8462 110.573H0V18.4297H73.8462V110.573ZM55.3846 18.4297H18.4615V55.2868H55.3846V18.4297ZM55.3846 73.7154H18.4615V110.573H55.3846V73.7154Z"
          fill="currentColor"
        />
        {/* A */}
        <path
          opacity="0.7"
          d="M166.1539 110.573H92.3077V18.4297H166.1539V110.573ZM147.6923 36.8583H110.7692V55.2868H147.6923V36.8583ZM147.6923 73.7154H110.7692V110.573H147.6923V73.7154Z"
          fill="currentColor"
        />
        {/* R */}
        <path
          opacity="0.7"
          d="M258.4616 110.573H240.0000V73.7154H203.0769V110.573H184.6154V18.4297H258.4616V110.573ZM240.0000 36.8583H203.0769V55.2868H240.0000V36.8583Z"
          fill="currentColor"
        />
        {/* U */}
        <path
          opacity="0.7"
          d="M350.7693 110.573H276.9231V18.4297H295.3846V92.144H332.3077V18.4297H350.7693V110.573Z"
          fill="currentColor"
        />
        {/* S */}
        <path
          opacity="0.7"
          d="M443.0770 110.573H369.2308V18.4297H443.0770V110.573ZM443.0770 36.8583H387.6923V55.2868H443.0770V36.8583ZM424.6154 73.7154H369.2308V92.144H424.6154V73.7154Z"
          fill="currentColor"
        />
      </g>
      <defs>
        <mask id={mask} maskUnits="userSpaceOnUse" x="0" y="0" width="443" height="129">
          <rect width="443" height="129" fill={`url(#${maskGradient})`} />
        </mask>
        <linearGradient id={maskGradient} x1="221" y1="0" x2="221" y2="112" gradientUnits="userSpaceOnUse">
          <stop stop-color="white" stop-opacity="0.7" />
          <stop offset="1" stop-color="white" stop-opacity="0" />
        </linearGradient>
        <filter
          id={filter}
          x="0"
          y="0"
          width="443.077"
          height="130.001"
          filterUnits="userSpaceOnUse"
          color-interpolation-filters="sRGB"
        >
          <feFlood flood-opacity="0" result="BackgroundImageFix" />
          <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feOffset dy="1" />
          <feGaussianBlur stdDeviation="1" />
          <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
          <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0" />
          <feBlend mode="normal" in2="shape" result="effect1_innerShadow_4938_16028" />
        </filter>
      </defs>
    </svg>
  )
}
