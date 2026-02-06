import { Metadata } from "next";
import { Poppins } from "next/font/google";

const poppins = Poppins({ weight: ["400", "700"], subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Auth Login",
  description: "Login page for admins",
};
const AuthLayout = ({ children }: { children: React.ReactNode }) => {
  return <div className={poppins.className}>{children}</div>;
};

export default AuthLayout;
