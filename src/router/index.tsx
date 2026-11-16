import {
  createBrowserRouter,
  Navigate,
  Outlet,
  redirect,
} from "react-router-dom";
//
import CLayout from "../component/CLayout";
import AuthSignin from "../page/auth/Signin";
import AuthSignup from "../page/auth/Signup";
import HomeIndex from "../page/home/index";
import ManagerIndex from "../page/manager";
import MemberIndex from "../page/member";
import MemberDetail from "../page/member/Detail";
import SalesIndex from "../page/sales";
import TicketIndex from "../page/ticket";
import { useAuthStore } from "../store/auth";

const checkAuth = () => {
  // check authentication logic
  const isAuth = useAuthStore.getState().user;

  if (!isAuth) {
    return redirect("/signin");
  }

  return null;
};

const checkRole = () => {
  const isAdmin =
    useAuthStore.getState().info?.permission === "ADMIN";

  if (!isAdmin) {
    return redirect("/");
  }

  return null;
};

const router = createBrowserRouter([
  {
    // no required Auth
    element: <CLayout isAuth={false} />,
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
  {
    loader: checkAuth,
    children: [
      {
        path: "/",
        element: <CLayout />,
        errorElement: <CLayout />,
        children: [
          {
            index: true,
            element: <Navigate to="/home" replace={true} />,
          },
          {
            path: "home",
            element: <HomeIndex />,
          },
          {
            path: "member",
            element: <Outlet />,
            children: [
              {
                index: true,
                element: <MemberIndex />,
              },
              {
                path: "detail/:id",
                element: <MemberDetail />,
              },
            ],
          },
          {
            loader: checkRole,
            children: [
              { path: "sales", element: <SalesIndex /> },
              {
                path: "manager",
                element: <ManagerIndex />,
              },
              {
                path: "ticket",
                element: <TicketIndex />,
              },
            ],
          },
        ],
      },
    ],
  },
]);

export default router;
