

const variants = {
  primary: "btn-primary",
  white: "bg-white text-ink hover:bg-lavender",
  pink: "bg-pink text-white shadow-[0_8px_20px_-8px_rgba(242,87,105,0.8)] hover:-translate-y-0.5 hover:bg-pink-dark",
  outline: "border border-primary/35 bg-white font-medium text-ink hover:border-primary hover:text-primary",
};

const sizes = {
  sm: "h-10 px-6 text-sm",
  md: "h-11 px-6 text-sm",
  lg: "h-12 px-8 text-[15px]",
  xl: "h-[54px] px-10 text-base",
};

export default function Button({ href, variant = "primary", size = "sm", className = "", children, ...props }) {
  const classes = `btn ${variants[variant]} ${sizes[size]} ${className}`;

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  );
}