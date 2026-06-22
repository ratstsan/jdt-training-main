import { useForm } from "react-hook-form";
import { CustomFormField, Form } from "../../components/form";
import { loginSchema, type LoginSchema } from "@/service/auth/form";
import { Input } from "@/components/input";
import { postAuth } from "@/service/auth/api";
import { useToken } from "../../hooks/useToken";
import { zodResolver } from "@hookform/resolvers/zod";

const Login = () => {
  const { changeUser } = useToken();
  const form = useForm<LoginSchema>({
    resolver: zodResolver(loginSchema),
    mode: "onChange",
  });

  const { handleSubmit, control, formState: { isSubmitting } } = form;

  const onSubmit = async (data: LoginSchema) => {
    try {
      const response = await postAuth(data);

      if (response) {
        const user = {
          accessToken: response?.accessToken,
          refreshToken: response?.refreshToken,
          username: response?.username,
          email: response?.email,
          image: response?.image,
        };
        changeUser(user);
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    // 1. Background utama full screen dengan gradasi gelap yang nyaman di mata
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex flex-col justify-center items-center px-4 font-sans">
      
      {/* 2. Card Pembungkus Form Login */}
      <div className="w-full max-w-md bg-slate-900/60 backdrop-blur-xl border border-slate-800 p-8 rounded-2xl shadow-2xl shadow-black/40 space-y-8">
        
        {/* Header/Judul Login */}
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-extrabold tracking-tight text-white">
            Welcome Back
          </h1>
          <p className="text-sm text-slate-400">
            Please enter your details to sign in
          </p>
        </div>

        <Form {...form}>
          {/* Jarak antar input field diatur konisten dengan space-y-5 */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            
            <div className="space-y-4">
              <CustomFormField<LoginSchema>
                control={control}
                name="username"
                label="Username"
              >
                {(field) => (
                  <div className="mt-1">
                    <Input 
                      {...field} 
                      placeholder="Enter your username" 
                      type="text" 
                      className="w-full bg-slate-950 border-slate-800 text-slate-100 placeholder:text-slate-500 focus:border-indigo-500 focus:ring-indigo-500 rounded-xl"
                    />
                  </div>
                )}
              </CustomFormField>

              <CustomFormField<LoginSchema>
                control={control}
                name="password"
                label="Password"
              >
                {(field) => (
                  <div className="mt-1">
                    <Input 
                      {...field} 
                      placeholder="••••••••" 
                      type="password" 
                      className="w-full bg-slate-950 border-slate-800 text-slate-100 placeholder:text-slate-500 focus:border-indigo-500 focus:ring-indigo-500 rounded-xl"
                    />
                  </div>
                )}
              </CustomFormField>
            </div>

            {/* Link tambahan pemanis (opsional) */}
            <div className="flex items-center justify-between text-xs pt-1">
              <label className="flex items-center space-x-2 text-slate-400 cursor-pointer">
                <input type="checkbox" className="rounded bg-slate-950 border-slate-800 text-indigo-600 focus:ring-0" />
                <span>Remember me</span>
              </label>
              <a href="#" className="text-indigo-400 hover:text-indigo-300 transition-colors">Forgot password?</a>
            </div>

            {/* 3. Tombol Login yang Interaktif & Punya Efek Loading */}
            <button 
              disabled={isSubmitting}
              className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-800 disabled:opacity-50 text-white font-medium py-3 px-4 rounded-xl shadow-lg shadow-indigo-600/20 transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer flex justify-center items-center"
            >
              {isSubmitting ? (
                <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
              ) : (
                "Sign In"
              )}
            </button>

          </form>
        </Form>
      </div>

      {/* Footer bawah card */}
      <p className="mt-6 text-xs text-slate-500">
        Don't have an account? <a href="#" className="text-indigo-400 hover:underline">Sign up for free</a>
      </p>

    </div>
  );
};

export default Login;