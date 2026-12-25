import SigninHeader from "../components/SigninHeader";
import SigninForm from "../components/SigninForm";
import SigninAction from "../components/SigninAction";

function Signin() {
  return (
    <main className="flex min-h-dvh bg-slate-100 items-center justify-center px-1.5">
      <div className="w-full max-w-sm py-5 px-3 rounded-2xl bg-white shadow-lg">
        <SigninHeader />

        <div className="mt-7 px-2">
          <SigninForm />
        </div>

        <div className="mt-5 px-2">
          <SigninAction type="submit" />
        </div>

        <p className="mt-3 text-center font-manrope text-xs  text-slate-600">
          Don't have an account?{" "}
          <a
            href="/signup"
            className="font-normal font-manrope text-blue-600 hover:underline"
          >
            Create Account
          </a>
        </p>
      </div>
    </main>
  );
}

export default Signin;
