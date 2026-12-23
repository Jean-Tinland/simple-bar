import Icon from "../icon.jsx";

export default function Nano(props) {
  return (
    <Icon width={256} height={256} {...props}>
      <circle fill="#209ce9" cx="128" cy="128" r="128" />
      <path
        fill="#fff"
        d="m3.723 0 6.875 10.76H4.775v1.365h5.881l-1.76 2.73h-4.12v1.364h3.242L3.006 24h1.85l5.068-7.781h4.215L19.129 24h1.865l-4.941-7.781h3.232v-1.364h-4.1l-1.732-2.73h5.832V10.76h-5.803L20.45 0h-1.785l-6.588 10.107L5.627 0H3.723zm8.324 12.959 1.217 1.896h-2.451l1.234-1.896z"
        transform="translate(56 56) scale(6)"
      />
    </Icon>
  );
}
