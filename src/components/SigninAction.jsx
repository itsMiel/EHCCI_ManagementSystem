import { ChevronRight } from "lucide-react";

function SigninAction({
  className = "",
  mode = "signin",
  type = "submit",
  ...props
}) {
  const label = mode === "signup" ? "Create Account" : "Sign in";

  return (
    <button
      type={type}
      className={`flex items-center justify-center gap-1 w-full rounded-2xl bg-bgButton px-3 py-2.5 font-inter text-sm font-bold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
      {...props}
    >
      {label}
      <ChevronRight size={16} />
    </button>
  );
}

export default SigninAction;
