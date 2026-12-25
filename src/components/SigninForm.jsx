import { useState } from "react";
import { User, Lock, Eye, EyeOff } from "lucide-react";
import FormInput from "./FormInput";

function SigninForm() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <form className="flex flex-col gap-2.5">
      <div className="flex flex-col gap-1">
        <label
          htmlFor="username"
          className="font-manrope text-sm font-semibold text-slate-700"
        >
          Email or Contact number
        </label>
        <FormInput
          id="username"
          name="username"
          type="text"
          autoComplete="username"
          icon={User}
          placeholder="Enter your email or contact number"
        />
      </div>

      <div className="flex flex-col gap-1">
        <label
          htmlFor="password"
          className="font-manrope text-sm font-semibold text-slate-700"
        >
          Password
        </label>
        <span className="font-manrope text-xs text-slate-500 font-medium">
          Must be at least 8 characters
        </span>

        <div className="relative">
          <FormInput
            id="password"
            name="password"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            icon={Lock}
            placeholder="Enter your password"
            className="pr-10"
          />
          <button
            type="button"
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => setShowPassword(!showPassword)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-700"
          >
            {showPassword ? <Eye size={18} /> : <EyeOff size={18} />}
          </button>
        </div>
      </div>
    </form>
  );
}

export default SigninForm;
