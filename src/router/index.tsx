import {
  createBrowserRouter,
  redirect,
} from "react-router-dom";
//
import CLayout from "../component/CLayout";
import AuthSignin from "../page/auth/signin";
import AuthSignup from "../page/auth/signup";
import HomeIndex from "../page/home/index";

const checkAuth = async () => {
  // check authentication logic
  // const isAuth = await checkAuth();
  const isAuth = false;

  if (!isAuth) {
    // if (isAuth) {
    return redirect("/signin");
  }

  return null;
};

const router = createBrowserRouter([
  {
    path: "/",
    element: <CLayout />,
    errorElement: <CLayout />,
    children: [
      {
        index: true,
        element: <HomeIndex />,
        loader: checkAuth,
      },
    ],
  },
  {
    // header, footer가 없는 상세 페이지
    path: "/detail/:id",
    loader: checkAuth,
  },
  {
    element: <CLayout />,
    children: [
      {
        path: "/signup",
        element: <AuthSignup />,
      },
      {
        path: "/signin",
        element: <AuthSignin />,
      },
    ],
  },
]);

export default router;
