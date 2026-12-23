import EHCCI_Logo from "../assets/EHCCI_Logo.png";

function SigninHeader({
  title = "Welcome Back!",
  subtitle = "Sign in to your account to continue.",
}) {
  return (
    <div className="flex flex-col gap-6 px-2">
      <div className="flex items-center justify-start gap-4">
        <img
          src={EHCCI_Logo}
          alt="EHCCI_Logo"
          className="h-16 w-16 rounded-full object-cover object-center"
        />

        <div className="flex flex-col font-manrope">
          <h2 className="font-bold text-2xl text-slate-700">EHCCI</h2>
          <span className="font-semibold text-sm text-slate-600">
            Exceptional Harvest Christian Church International
          </span>
        </div>
      </div>

      <div className="flex flex-col font-manrope">
        <h2 className="text-slate-700 font-normal text-2xl">{title}</h2>
        <p className="font-normal text-slate-500 text-sm">{subtitle}</p>
      </div>
    </div>
  );
}

export default SigninHeader;
