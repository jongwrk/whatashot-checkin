import {
  createBrowserRouter,
  Navigate,
  redirect,
} from "react-router-dom";
//
import CLayout from "../component/CLayout";
import AuthSignin from "../page/auth/Signin";
import AuthSignup from "../page/auth/Signup";
import HomeIndex from "../page/home/index";
import HomeTodayList from "../page/home/TodayList";
import ManagerIndex from "../page/manager";
import MemberIndex from "../page/member";
import MemberDetail from "../page/member/Detail";
import SalesIndex from "../page/sales";
import TicketIndex from "../page/ticket";

const checkAuth = async () => {
  // check authentication logic
  // const isAuth = await checkAuth();
  const isAuth = true;

  if (!isAuth) {
    // if (isAuth) {
    return redirect("/signin");
  }

  return null;
};

const checkRole = async () => {
  const isAdmin = true;

  if (!isAdmin) {
    return redirect("/");
  }

  return null;
};

const router = createBrowserRouter([
  {
    // no required Auth
    element: <CLayout isSearch={false} />,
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
            element: <MemberIndex />,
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
      {
        // header, footer가 없는 상세 페이지
        path: "/home/todayList",
        element: (
          <CLayout isHeader={false} isFooter={false} />
        ),
        children: [
          {
            index: true,
            element: <HomeTodayList />,
          },
        ],
      },
      {
        // header, footer가 없는 상세 페이지
        path: "/member/detail/:id",
        element: (
          <CLayout isHeader={false} isFooter={false} />
        ),
        children: [
          { index: true, element: <MemberDetail /> },
        ],
      },
    ],
  },
]);

export default router;
