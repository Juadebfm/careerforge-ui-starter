import { useState } from "react";
import { BrowserRouter, Route, Routes, useNavigate } from "react-router";
import SignIn from "./pages/SignIn";
import ClassLayout, { ClassHome } from "./lessons/dec19/ClassLayout";

function CareerForgeRoutes() {
  const navigate = useNavigate();
  const [verification, setVerification] = useState();
  //2 more effect functions

  // 5 resuable function

  return (
    <>
      {/* handles all normal dashboard pages */}
      <Routes>
        <Route path="/login" element={<SignIn />} />
      </Routes>

      <Routes>
        <Route path="/class/19-dec" element={<ClassLayout />}>
          <Route index element={<ClassHome />} />
          <Route path="state" element={<StateLesson />} />
          <Route path="forms" element={<FormLesson />} />
        </Route>
      </Routes>
    </>
  );
}
