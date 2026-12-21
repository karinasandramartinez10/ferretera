import { Suspense } from "react";
import { Loading } from "../../../components/Loading";
import { ResetPassword } from "./ResetPassword";

// ResetPassword reads the token from the URL, which only exists in the browser
// for a static page; without this boundary the build fails to prerender it.
const ResetPasswordPage = () => {
  return (
    <Suspense fallback={<Loading />}>
      <ResetPassword />
    </Suspense>
  );
};

export default ResetPasswordPage;
