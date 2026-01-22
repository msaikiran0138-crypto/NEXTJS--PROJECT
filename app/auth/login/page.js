import AuthForm from "@/app/components/AuthForm";
 
export default function LoginPage() {
  return (
    <>
      <AuthForm title="Login to your account" type="login" />
      <p className="auth-link">
        Don't have an account? <a href="/auth/register">Register</a><br/>
        <a href="/auth/forgot">Forgot Password?</a>
      </p>
    </>
  );
}