import SigninHeader from "../components/SigninHeader";
import SignupForm from "../components/SignupForm";
import SigninAction from "../components/SigninAction";

function Signup() {
  return (
    <main className="flex min-h-dvh bg-cream items-center justify-center px-1.5">
      <div className="w-full max-w-sm py-5 px-3 rounded-2xl bg-cards-background shadow-lg">
        <SigninHeader
          title="Create Account"
          subtitle="Create your account to get started."
        />

        <div className="mt-7 px-2">
          <SignupForm />
        </div>

        <div className="mt-5 px-2">
          <SigninAction mode="signup" type="submit" />
        </div>

        <p className="mt-3 text-center font-manrope text-xs  text-slate-600">
          Already have an account?{" "}
          <a
            href="/signin"
            className="font-normal font-manrope text-blue-600 hover:underline"
          >
            Sign in
          </a>
        </p>
      </div>
    </main>
  );
}

export default Signup;
