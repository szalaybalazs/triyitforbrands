"use client";

import { Eye, EyeSlash } from "@mynaui/icons-react";
import {
  type ChangeEvent,
  type FC,
  type InputHTMLAttributes,
  type TextareaHTMLAttributes,
  useEffect,
  useRef,
  useState,
} from "react";
import { cn } from "@/app/cn";

const a = navigator.userAgent || navigator.vendor || (window as any).opera;
const isMobile =
  /(android|bb\d+|meego).+mobile|avantgo|bada\/|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|iris|kindle|lge |maemo|midp|mmp|mobile.+firefox|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\/|plucker|pocket|psp|series(4|6)0|symbian|treo|up\.(browser|link)|vodafone|wap|windows ce|xda|xiino|android|ipad|playbook|silk/i.test(
    a,
  ) ||
  /1207|6310|6590|3gso|4thp|50[1-6]i|770s|802s|a wa|abac|ac(er|oo|s-)|ai(ko|rn)|al(av|ca|co)|amoi|an(ex|ny|yw)|aptu|ar(ch|go)|as(te|us)|attw|au(di|-m|r |s )|avan|be(ck|ll|nq)|bi(lb|rd)|bl(ac|az)|br(e|v)w|bumb|bw-(n|u)|c55\/|capi|ccwa|cdm-|cell|chtm|cldc|cmd-|co(mp|nd)|craw|da(it|ll|ng)|dbte|dc-s|devi|dica|dmob|do(c|p)o|ds(12|-d)|el(49|ai)|em(l2|ul)|er(ic|k0)|esl8|ez([4-7]0|os|wa|ze)|fetc|fly(-|_)|g1 u|g560|gene|gf-5|g-mo|go(\.w|od)|gr(ad|un)|haie|hcit|hd-(m|p|t)|hei-|hi(pt|ta)|hp( i|ip)|hs-c|ht(c(-| |_|a|g|p|s|t)|tp)|hu(aw|tc)|i-(20|go|ma)|i230|iac( |-|\/)|ibro|idea|ig01|ikom|im1k|inno|ipaq|iris|ja(t|v)a|jbro|jemu|jigs|kddi|keji|kgt( |\/)|klon|kpt |kwc-|kyo(c|k)|le(no|xi)|lg( g|\/(k|l|u)|50|54|-[a-w])|libw|lynx|m1-w|m3ga|m50\/|ma(te|ui|xo)|mc(01|21|ca)|m-cr|me(rc|ri)|mi(o8|oa|ts)|mmef|mo(01|02|bi|de|do|t(-| |o|v)|zz)|mt(50|p1|v )|mwbp|mywa|n10[0-2]|n20[2-3]|n30(0|2)|n50(0|2|5)|n7(0(0|1)|10)|ne((c|m)-|on|tf|wf|wg|wt)|nok(6|i)|nzph|o2im|op(ti|wv)|oran|owg1|p800|pan(a|d|t)|pdxg|pg(13|-([1-8]|c))|phil|pire|pl(ay|uc)|pn-2|po(ck|rt|se)|prox|psio|pt-g|qa-a|qc(07|12|21|32|60|-[2-7]|i-)|qtek|r380|r600|raks|rim9|ro(ve|zo)|s55\/|sa(ge|ma|mm|ms|ny|va)|sc(01|h-|oo|p-)|sdk\/|se(c(-|0|1)|47|mc|nd|ri)|sgh-|shar|sie(-|m)|sk-0|sl(45|id)|sm(al|ar|b3|it|t5)|so(ft|ny)|sp(01|h-|v-|v )|sy(01|mb)|t2(18|50)|t6(00|10|18)|ta(gt|lk)|tcl-|tdg-|tel(i|m)|tim-|t-mo|to(pl|sh)|ts(70|m-|m3|m5)|tx-9|up(\.b|g1|si)|utst|v400|v750|veri|vi(rg|te)|vk(40|5[0-3]|-v)|vm40|voda|vulc|vx(52|53|60|61|70|80|81|83|85|98)|w3c(-| )|webc|whit|wi(g |nc|nw)|wmlb|wonu|x700|yas-|your|zeto|zte-/i.test(
    a.substr(0, 4),
  );

interface iInputProps {
  id?: string;
  value?: string;
  name?: string;
  onNativeChange?: (event: ChangeEvent<HTMLInputElement>) => void;
  onChange?: (value: string, name?: string) => void;
  onTextChange?: (value: string) => void;
  placeholder?: string;
  type?:
    | "text"
    | "email"
    | "password"
    | "date"
    | "number"
    | "datetime-local"
    | "tel"
    | "month";
  pattern?: string;
  inputMode?:
    | "search"
    | "text"
    | "email"
    | "tel"
    | "none"
    | "url"
    | "numeric"
    | "decimal"
    | undefined;
  className?: string;
  error?: string;
  invalid?: boolean;
  disabled?: boolean;
  textarea?: boolean;
  showLength?: boolean;
  maxLength?: number;
  formik?: any;
  code?: boolean;
  minimal?: boolean;
  autoComplete?: string;
  required?: boolean;
  loading?: boolean;
  selectOnFocus?: boolean;
  onFocus?: () => void;
  onBlur?: () => void;
  customStyle?: React.CSSProperties;
  onKeyDown?: (event: React.KeyboardEvent<any>) => void;

  inputProps?: Omit<
    InputHTMLAttributes<HTMLInputElement> &
      TextareaHTMLAttributes<HTMLTextAreaElement>,
    "type" | "value" | "onChange" | "onKeyDown" | "onFocus" | "onBlur"
  >;
}

const Input: FC<iInputProps> = ({
  id,
  value,
  name,
  onChange,
  onTextChange,
  onNativeChange,
  onKeyDown,
  placeholder,
  type,
  error,
  disabled,
  textarea,
  showLength,
  maxLength,
  formik,
  autoComplete,
  pattern,
  inputMode,
  className,
  invalid,
  onBlur,
  inputProps,
  selectOnFocus,
}) => {
  const [localType, setLocalType] = useState(type ?? "text");
  const wrapper = useRef<HTMLDivElement>(null);
  const [isFocused, setIsFocused] = useState<boolean>(false);
  const focusedRef = useRef<boolean>(false);
  const inputRef = useRef<HTMLInputElement | HTMLTextAreaElement>(null);
  const posRef = useRef<number>(-1);
  const scrollRef = useRef<number>(0);

  const _handleTouch = (event: TouchEvent) => {
    if (!focusedRef.current) return;
    if (!isMobile) return;
    // check if the element is a descendent of wrapper.current
    const top = wrapper.current?.getBoundingClientRect?.()?.top ?? 0;
    const diff = posRef.current - top;

    if (
      !wrapper.current?.contains(event.target as Node) ||
      Math.abs(diff) > 60
    ) {
      inputRef.current?.blur();
    }
  };

  const length = value?.length;

  const _handleScroll = () => {
    if (!focusedRef.current) return;
    if (!isMobile) return;
    const diff = scrollRef.current - window.scrollY;
    if (Math.abs(diff) > 60) inputRef.current?.blur();
  };

  const _handleFocus = () => {
    setIsFocused(true);

    if (selectOnFocus) setTimeout(() => inputRef.current?.select(), 50);
  };

  const _handleBlur = () => {
    setIsFocused(false);
    onBlur?.();
  };

  // biome-ignore lint/correctness/useExhaustiveDependencies: <explanation>
  useEffect(() => {
    focusedRef.current = isFocused;
    if (isFocused) {
      const timeout = setTimeout(() => {
        posRef.current = wrapper.current?.getBoundingClientRect?.()?.top ?? 0;
        scrollRef.current = window.scrollY;

        window.addEventListener("touchmove", _handleTouch);
        window.addEventListener("scroll", _handleScroll);
      }, 960);

      return () => {
        clearTimeout(timeout);
        window.removeEventListener("touchmove", _handleTouch);
        window.removeEventListener("scroll", _handleScroll);
      };
    } else {
      window.removeEventListener("touchmove", _handleTouch);
      window.removeEventListener("scroll", _handleScroll);

      return () => {};
    }
  }, [isFocused]);

  const _handleChange = (event: any) => {
    onNativeChange?.(event);
    const {
      target: { value },
    } = event;
    onChange?.(value, name);
    onTextChange?.(value);
    formik?.setFieldValue?.(name ?? "", value);
  };

  const _handleTypeToggle = () => {
    setLocalType((type) => (type === "password" ? "text" : "password"));
    inputRef.current?.focus?.();
  };

  const Comp = textarea ? "textarea" : "input";

  const _handleCopy = (event: any) => {
    if (type === "password") {
      event.preventDefault();
      event.stopPropagation();
    }
  };
  const _error = error ?? formik?.errors?.[name ?? ""];

  const _value = value ?? formik?.values?.[name ?? ""];

  return (
    // biome-ignore lint/a11y/noStaticElementInteractions: <explanation>
    <div
      onMouseDown={() => {
        inputRef.current?.focus();
      }}
      className={cn(
        "max-w-96 w-full relative transition-all h-10 bg-white text-sm flex items-center rounded-md border-2 border-gray-200 focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-brand-500 focus-within:border-brand-500",
        (_error || invalid) && "!border-coral-500 focus-within:ring-coral-500",
        textarea ? "h-fit" : "overflow-hidden h-10",
        className,
      )}
    >
      <div className="relative flex h-full w-full flex items-center">
        <Comp
          {...inputProps}
          className={cn(
            "w-full h-full bg-transparent font-sans outline-none text-sm text-gray-700 font-[450] placeholder:text-gray-400 disabled:bg-gray-100",
            "placeholder-shown:text-ellipsis pl-3.5",
            textarea && "py-2",
          )}
          ref={inputRef as any}
          disabled={disabled}
          type={localType}
          autoComplete={autoComplete}
          value={_value}
          onChange={_handleChange}
          onKeyDown={onKeyDown}
          placeholder={placeholder}
          onFocus={_handleFocus}
          onBlur={_handleBlur}
          onCopyCapture={_handleCopy}
          pattern={pattern}
          inputMode={inputMode}
          id={id}
          name={name}
        />
      </div>
      {showLength && (
        <div className="select-none pointer-events-none px-2 h-full block flex-shrink-0 text-gray-500 font-medium flex items-center justify-center text-xs">
          {(_value || "").length}
          {maxLength && `/${maxLength}`}
        </div>
      )}
      {type === "password" && !_error && (
        <div
          className={cn(
            "w-10 h-full block flex-shrink-0 text-gray-500 flex items-center justify-center p-1",
          )}
        >
          <button
            tabIndex={-1}
            type="button"
            onClick={_handleTypeToggle}
            className="w-full h-full bg-transparent outline-none [&>svg]:size-4 [&>svg]:stroke-2 h-8 w-8 rounded hover:bg-gray-100 active:bg-gray-200/60 flex items-center justify-center"
          >
            {localType === "password" ? <Eye /> : <EyeSlash />}
          </button>
        </div>
      )}
      <span className="absolute right-0 top-full translate-y-2 text-xs font-medium text-gray-400">
        {length}
        {maxLength && ` / ${maxLength}`}
      </span>
    </div>
  );
};

export default Input;
