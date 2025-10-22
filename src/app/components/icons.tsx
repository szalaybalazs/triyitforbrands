import { SVGProps, useId } from "react";

export const Announcement = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="icon-announcement"
    viewBox="0 0 24 24"
    {...props}
  >
    <path
      d="m5.04 14.3-.1-.3H4a2 2 0 0 1-2-2v-2c0-1.1.9-2 2-2h1a1 1 0 0 1 1-1h6.34a3 3 0 0 0 2.12-.88l1.66-1.66A5 5 0 0 1 19.66 3H21a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-1.34a5 5 0 0 1-3.54-1.46l-1.66-1.66a3 3 0 0 0-2.12-.88H11v5a1 1 0 0 1-1 1H8a1 1 0 0 1-.95-.68l-2-5.98a1 1 0 0 1 0-.05z"
      className="fill-current"
      opacity={0.5}
    />
    <rect width={8} height={10} x={4} y={6} className="fill-current" rx={1} />
  </svg>
);

export const Presentation = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="icon-presentation"
    viewBox="0 0 24 24"
    {...props}
  >
    <path
      d="m11 18.62-6.55 3.27a1 1 0 0 1-.9-1.78L11 16.38V5a1 1 0 0 1 2 0v11.38l7.45 3.73a1 1 0 0 1-.9 1.78L13 18.62V21a1 1 0 0 1-2 0v-2.38z"
      className="fill-current"
      opacity={0.5}
    />
    <path
      d="M21 14a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2V4a1 1 0 1 1 0-2h18a1 1 0 0 1 0 2v10z"
      className="fill-current"
    />
  </svg>
);

export const Cart = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="icon-shopping-cart"
    viewBox="0 0 24 24"
    {...props}
  >
    <path
      d="M7 4h14a1 1 0 0 1 .9 1.45l-4 8a1 1 0 0 1-.9.55H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1z"
      className="fill-current"
      opacity={0.5}
    />
    <path
      d="M17.73 19a2 2 0 1 1-3.46 0H8.73a2 2 0 1 1-3.42-.08A3 3 0 0 1 5 13.17V4H3a1 1 0 1 1 0-2h3a1 1 0 0 1 1 1v10h11a1 1 0 0 1 0 2H6a1 1 0 0 0 0 2h12a1 1 0 0 1 0 2h-.27z"
      className="fill-current"
    />
  </svg>
);

export const ChatGroup = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="icon-chat-group-alt"
    viewBox="0 0 24 24"
    {...props}
  >
    <rect
      width={16}
      height={13}
      x={2}
      y={2}
      className="fill-current"
      opacity={0.5}
      rx={2}
    />
    <path
      d="M6 16V8c0-1.1.9-2 2-2h12a2 2 0 0 1 2 2v13a1 1 0 0 1-1.7.7L16.58 18H8a2 2 0 0 1-2-2z"
      className="fill-current"
    />
  </svg>
);

export const ClickTarget = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="icon-click-target"
    viewBox="0 0 24 24"
    {...props}
  >
    <path
      d="M21.97 12.73c-.25-.22-.56-.4-.92-.54L20 11.8a8 8 0 1 0-8.2 8.2l.4 1.06c.12.36.3.67.53.92a10 10 0 1 1 9.25-9.25zm-10.95 5.19a6 6 0 1 1 6.9-6.9l-2.39-.9a4 4 0 1 0-5.41 5.41l.9 2.39z"
      className="fill-current"
      opacity={0.5}
    />
    <path
      d="m17.96 16.54 3.75 3.75a1 1 0 0 1-1.42 1.42l-3.75-3.75-.57 2.28a1 1 0 0 1-1.9.11l-3-8a1 1 0 0 1 1.28-1.29l8 3a1 1 0 0 1-.1 1.91l-2.3.57z"
      className="fill-current"
    />
  </svg>
);
export const Star = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="icon-star"
    viewBox="0 0 24 24"
    {...props}
  >
    <circle cx={12} cy={12} r={10} className="fill-current" opacity={0.5} />
    <path
      d="M9.53 16.93a1 1 0 0 1-1.45-1.05l.47-2.76-2-1.95a1 1 0 0 1 .55-1.7l2.77-.4 1.23-2.51a1 1 0 0 1 1.8 0l1.23 2.5 2.77.4a1 1 0 0 1 .55 1.71l-2 1.95.47 2.76a1 1 0 0 1-1.45 1.05L12 15.63l-2.47 1.3z"
      className="fill-current"
    />
  </svg>
);

export const Deliver = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="icon-deliver"
    viewBox="0 0 24 24"
    {...props}
  >
    <path
      d="M20 18a3 3 0 0 0-6 0 1 1 0 0 1-1-1V9a1 1 0 0 1 1-1h5.33a1 1 0 0 1 .95.68l1.67 5c.03.1.05.21.05.32v3a1 1 0 0 1-1 1h-1zm-.39-5-1-3H16v3h3.61zM7 20a2 2 0 1 1 0-4 2 2 0 0 1 0 4zm10 0a2 2 0 1 1 0-4 2 2 0 0 1 0 4z"
      className="fill-current"
      opacity={0.5}
    />
    <path
      d="M10 18a3 3 0 0 0-6 0H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v12h-4z"
      className="fill-current"
    />
  </svg>
);

export const Mail = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="icon-mail"
    viewBox="0 0 24 24"
    {...props}
  >
    <path
      d="M22 8.62V18a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8.62l9.55 4.77a1 1 0 0 0 .9 0L22 8.62z"
      className="fill-current"
      opacity={0.5}
    />
    <path
      d="m12 11.38-10-5V6c0-1.1.9-2 2-2h16a2 2 0 0 1 2 2v.38l-10 5z"
      className="fill-current"
    />
  </svg>
);

export const Book = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="icon-book-closed"
    viewBox="0 0 24 24"
    {...props}
  >
    <path
      d="M5 3h2l5 2 5-2h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5c0-1.1.9-2 2-2z"
      className="fill-current"
      opacity={0.5}
    />
    <path
      d="M7 3h10v11a1 1 0 0 1-1.45.9L12 13.11l-3.55 1.77A1 1 0 0 1 7 14V3z"
      className="fill-current"
    />
  </svg>
);
export const Trophy = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="icon-trophy"
    viewBox="0 0 24 24"
    {...props}
  >
    <path
      d="M7 4v2H4v4c0 1.1.9 2 2 2h1v2H6a4 4 0 0 1-4-4V6c0-1.1.9-2 2-2h3zm10 2V4h3a2 2 0 0 1 2 2v4a4 4 0 0 1-4 4h-1v-2h1a2 2 0 0 0 2-2V6h-3zm-3 14h2a1 1 0 0 1 0 2H8a1 1 0 0 1 0-2h2a1 1 0 0 0 1-1v-3h2v3a1 1 0 0 0 1 1z"
      className="fill-current"
      opacity={0.5}
    />
    <path
      d="M8 2h8a2 2 0 0 1 2 2v7a6 6 0 1 1-12 0V4c0-1.1.9-2 2-2z"
      className="fill-current"
    />
  </svg>
);

export const Dashboard = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="icon-dashboard"
    viewBox="0 0 24 24"
    {...props}
  >
    <path
      d="M3 11h2a1 1 0 0 1 0 2H3v-2zm3.34-6.07 1.42 1.41a1 1 0 0 1-1.42 1.42L4.93 6.34l1.41-1.41zM13 3v2a1 1 0 0 1-2 0V3h2zm6.07 3.34-1.41 1.42a1 1 0 1 1-1.42-1.42l1.42-1.41 1.41 1.41zM21 13h-2a1 1 0 0 1 0-2h2v2z"
      className="fill-current"
    />
    <path
      d="M12 22a10 10 0 1 1 0-20 10 10 0 0 1 0 20zm-6.93-6h13.86a8 8 0 1 0-13.86 0z"
      className="fill-current"
      opacity={0.5}
    />
    <path
      d="M11 14.27V9a1 1 0 0 1 2 0v5.27a2 2 0 1 1-2 0z"
      className="fill-current"
    />
  </svg>
);

export const SampleSmart = (props: SVGProps<SVGSVGElement>) => {
  const id = useId();
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={26}
      height={26}
      viewBox="0 0 26 26"
      fill="none"
      {...props}
    >
      <mask
        id={id}
        width={28}
        height={28}
        x={-1}
        y={-1}
        maskUnits="userSpaceOnUse"
        style={{
          maskType: "alpha",
        }}
      >
        <path fill="#D9D9D9" stroke="#000" d="M13 13v13h12.5L26 0H0v13h13Z" />
      </mask>
      <g stroke="#1A1F3D" strokeWidth={2} mask={`url(#${id})`}>
        <rect width={24} height={24} x={1} y={1} rx={12} />
        <rect width={15} height={15} x={5.5} y={5.5} rx={7.5} />
      </g>
      <rect width={7} height={7} x={9.5} y={9.5} fill="#F3931E" rx={3.5} />
    </svg>
  );
};

export const ValidateNow = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={26}
    height={25}
    fill="none"
    viewBox="0 0 26 25"
    {...props}
  >
    <path
      stroke="#1A1F3D"
      strokeWidth={2}
      d="M4.086 23.507v-4.593a.771.771 0 0 0-.772-.771A2.314 2.314 0 0 1 1 15.829V4a3 3 0 0 1 3-3h18a3 3 0 0 1 3 3v11.143a3 3 0 0 1-3 3H10.655a1 1 0 0 0-.687.273l-5.545 5.237a.2.2 0 0 1-.337-.146Z"
    />
    <rect
      width={4.114}
      height={4.114}
      x={5.457}
      y={7.514}
      fill="#F19100"
      rx={2.057}
    />
    <rect
      width={4.114}
      height={4.114}
      x={10.943}
      y={7.514}
      fill="#F19100"
      rx={2.057}
    />
    <rect
      width={4.114}
      height={4.114}
      x={16.429}
      y={7.514}
      fill="#F19100"
      rx={2.057}
    />
  </svg>
);

export const BrandTracker = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={26}
    height={26}
    fill="none"
    viewBox="0 0 26 26"
    {...props}
  >
    <path
      fill="#F19101"
      d="M6.198 12.875c-.271 1.005-1.324 1.914-3.062 1.914-1.737 0-1.674-.224-2.136-.638l.845-1.053c.367.335.957.527 1.594.527.638 0 1.212-.287 1.356-.766.143-.478-.144-.733-.941-.733h-.638l.255-.909L5.114 9.83H2.53l.303-1.1H7.09l-.256.893-1.801 1.53c1.052.176 1.419.83 1.18 1.706l-.016.016ZM11.89 12.811c-.335 1.212-1.563 1.978-2.854 1.978-1.292 0-2.44-1.02-1.898-2.934.574-2.041 2.153-3.189 4.002-3.189 1.85 0 1.228.144 1.579.399l-.797 1.004c-.272-.223-.654-.303-1.053-.303-1.02 0-1.833.59-2.184 1.722.446-.35 1.02-.526 1.658-.526 1.18 0 1.898.733 1.579 1.85h-.032Zm-1.387.064c.143-.542-.16-.893-.782-.893-.621 0-1.164.367-1.307.893-.144.51.143.877.829.877.686 0 1.116-.335 1.26-.877ZM12.703 11.727c.542-1.96 1.96-3.061 3.46-3.061 1.498 0 2.296 1.116 1.753 3.061-.542 1.961-1.96 3.062-3.46 3.062-1.498 0-2.295-1.117-1.753-3.062Zm3.81 0c.383-1.339.048-1.897-.653-1.897-.702 0-1.34.558-1.722 1.897-.383 1.34-.048 1.898.653 1.898.702 0 1.356-.559 1.722-1.898ZM19.208 9.686a1.134 1.134 0 0 1 1.068-.813c.463 0 .75.32.622.813-.128.479-.606.83-1.068.83-.463 0-.75-.351-.606-.83h-.016Z"
    />
    <path
      fill="#1E1C3C"
      stroke="#1A1F3D"
      strokeLinejoin="round"
      strokeWidth={0.5}
      d="M11.284 17.61a.25.25 0 0 0-.138.206l-.08 1.084a.25.25 0 0 0 .231.267l4.02.302c-1.012.759-2.346 1.642-3.835 2.333-1.76.817-3.716 1.356-5.605 1.125h-.002c-1.332-.154-2.244-.683-2.784-1.514-.773-1.205-.664-2.889-.473-4a.25.25 0 0 0-.247-.292h-1.1a.25.25 0 0 0-.247.21c-.21 1.308-.286 3.332.738 4.927.814 1.271 2.148 2.019 3.94 2.233.35.05.713.066 1.054.066 3.674 0 7.266-2.15 9.452-3.776l-.564 3.808a.25.25 0 0 0 .211.284l1.084.16a.25.25 0 0 0 .284-.21l.973-6.474a.25.25 0 0 0-.229-.286l-6.52-.494a.25.25 0 0 0-.131.025l-.032.016ZM20.875 2.583a.25.25 0 0 0 .076.04c.792.249 1.408.675 1.852 1.266.445.594.728 1.37.828 2.332v.001c.206 1.867-.712 4.07-1.826 5.965a28.637 28.637 0 0 1-2.803 3.906.25.25 0 0 0 .011.337l.766.782a.25.25 0 0 0 .366-.01 28.94 28.94 0 0 0 3.015-4.178c1.22-2.076 2.309-4.651 2.052-6.984-.14-1.256-.53-2.318-1.172-3.156-.642-.84-1.523-1.442-2.62-1.79-2.085-.662-4.875-.357-7.836.818-2.466.968-4.761 2.436-6.288 3.98a.25.25 0 0 0 .177.425h1.61a.25.25 0 0 0 .161-.058c1.56-1.31 3.696-2.479 5.847-3.191 2.124-.704 4.223-.948 5.784-.485Z"
    />
  </svg>
);

export const Ihut = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={21}
    height={26}
    fill="none"
    viewBox="0 0 21 26"
    {...props}
  >
    <path
      fill="#F19101"
      d="M17 24.5H6.5l-4-1-1-2.5L4 16l4.5 1 3-1 4.5-.5 3.5 5.5-.5 2.5-2 1Z"
    />
    <path
      fill="#1D1D3C"
      stroke="#1D1D3C"
      strokeLinejoin="round"
      strokeWidth={0.5}
      d="M4.98 16.058c1.886.552 3.863.349 5.653-.6l-5.652.6Zm0 0 3.394-6.176a.728.728 0 0 0 .087-.35V4.064h.21a.714.714 0 0 0 .708-.72c0-.393-.31-.72-.709-.72h-.915a.215.215 0 0 1-.209-.22c0-.125.1-.219.209-.219h5.494c.11 0 .21.094.21.22s-.1.22-.21.22h-.915a.714.714 0 0 0-.709.72c0 .392.31.719.71.719h.208v5.468c0 .123.03.243.089.35l2.48 4.517a8.924 8.924 0 0 0-4.48 1.06l-5.651.599Zm14.824 3.933L13.956 9.346V3.897a1.66 1.66 0 0 0 .916-1.49c0-.908-.723-1.657-1.624-1.657H7.753c-.901 0-1.624.749-1.624 1.657 0 .652.372 1.22.915 1.49v5.45L1.197 19.99a3.571 3.571 0 0 0 .028 3.509c.626 1.094 1.74 1.75 2.984 1.75h12.58c1.245 0 2.359-.658 2.984-1.75a3.56 3.56 0 0 0 .03-3.51Zm-1.235.7a2.117 2.117 0 0 1-.018 2.087 2.008 2.008 0 0 1-1.76 1.035H4.212a2.01 2.01 0 0 1-1.76-1.035 2.118 2.118 0 0 1-.016-2.087l1.84-3.35a8.816 8.816 0 0 0 3.238.442h.002a8.943 8.943 0 0 0 3.772-1.051c1.465-.775 3.067-1.054 4.658-.817l2.624 4.776Z"
    />
  </svg>
);
