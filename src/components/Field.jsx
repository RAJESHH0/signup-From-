export default function Field({
  label,
  id,
  error,
  register,
  type = "text",
  placeholder,
  endAdornment,
  ...rest
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={id}
        className="text-sm font-medium text-ink dark:text-dark-ink"
      >
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          type={type}
          placeholder={placeholder}
          aria-invalid={error ? "true" : "false"}
          aria-describedby={error ? `${id}-error` : undefined}
          className={`w-full rounded-md border bg-panel dark:bg-dark-panel px-3.5 py-2.5 text-[15px] text-ink dark:text-dark-ink placeholder:text-slate-light dark:placeholder:text-dark-slate/70 outline-none transition-colors focus:ring-2 focus:ring-brass/40 dark:focus:ring-dark-brass/40 ${
            endAdornment ? "pr-10" : ""
          } ${
            error
              ? "border-rust focus:border-rust"
              : "border-line dark:border-dark-line focus:border-brass dark:focus:border-dark-brass"
          }`}
          {...register}
          {...rest}
        />
        {endAdornment ? (
          <div className="absolute inset-y-0 right-2 flex items-center">
            {endAdornment}
          </div>
        ) : null}
      </div>
      {error ? (
        <p
          id={`${id}-error`}
          className="text-sm text-rust dark:text-rust"
          role="alert"
        >
          {error.message}
        </p>
      ) : null}
    </div>
  );
}
