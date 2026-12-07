import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import useAuthForm from "../hooks/useAuthForm";
import Logo from "../components/layout/Logo";

export default function Auth({ mode }) {
  const { isSignUp, values, error, onChange, onSubmit, linkState } =
    useAuthForm(mode);
  const title = isSignUp ? "Ro'yxatdan o'tish" : "Kirish";
  return (
    <div className="grid min-h-screen place-items-center p-4">
      <motion.form
        onSubmit={onSubmit}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-sm space-y-3 rounded-xl border border-line bg-panel p-6"
      >
        <Logo />
        <h1 className="pt-2 text-lg font-semibold">{title}</h1>
        {isSignUp && (
          <input
            className="input"
            placeholder="Ismingiz"
            value={values.name}
            onChange={onChange("name")}
          />
        )}
        <input
          className="input"
          type="email"
          placeholder="Email"
          value={values.email}
          onChange={onChange("email")}
        />
        <input
          className="input"
          type="password"
          placeholder="Parol"
          value={values.password}
          onChange={onChange("password")}
        />
        {error && (
          <motion.p
            initial={{ x: -8 }}
            animate={{ x: 0 }}
            className="text-sm text-red-400"
          >
            {error}
          </motion.p>
        )}
        <button className="btn w-full">{title}</button>
        <p className="text-center text-sm text-zinc-400">
          {isSignUp ? "Akkauntingiz bormi? " : "Akkauntingiz yo'qmi? "}
          <Link
            to={isSignUp ? "/signin" : "/signup"}
            state={linkState}
            className="text-brand"
          >
            {isSignUp ? "Kirish" : "Ro'yxatdan o'tish"}
          </Link>
        </p>
        
      </motion.form>
    </div>
  );
}
