import { useNavigate } from "react-router-dom";
//
import { useState } from "react";
import styled from "styled-components";
import {
  Add,
  Back,
  Container,
  Head,
  Title,
} from "../../../common/style";
import { SPACING } from "../../../common/theme";
import AddCheckinModal from "../component/AddCheckinModal";
import CheckinCard from "../component/CheckinCard";
import { CardWrapper, Label } from "../home.style";

const TodayLabel = styled(Label)`
  text-align: center;
  margin-block: ${SPACING.S};
`;

function HomeTodayList() {
  const tmpList = [
    {
      gender: "여",
      name: "김김김",
      ticket: "주 2회 | 총 8회",
      remainCount: 8,
      dt: "2026-12-31",
      isCheckined: true,
    },
    {
      gender: "남",
      name: "김김김",
      ticket: "주 2회 | 총 8회",
      remainCount: 8,
      dt: "2026-12-31",
      isCheckined: false,
    },
    {
      gender: "여",
      name: "김김김",
      ticket: "주 2회 | 총 8회",
      remainCount: 8,
      dt: "2026-12-31",
      isCheckined: true,
    },
    {
      gender: "남",
      name: "김김김",
      ticket: "주 2회 | 총 8회",
      remainCount: 8,
      dt: "2026-12-31",
      isCheckined: false,
    },
  ];

  const [isShowModal, setIsShowModal] = useState(false);

  const nav = useNavigate();

  function clickBack() {
    nav("/home", { replace: true });
  }

  function clickAdd() {
    setIsShowModal(true);
  }

  function clickClose() {
    setIsShowModal(false);
  }

  function handleConfirm(uid: string) {
    console.log(uid);
    clickClose();
  }

  return (
    <Container>
      <Head>
        <Back onClick={clickBack}>⬅️뒤로가기</Back>
        <Title>출석 (8 / 10명)</Title>
        <Add onClick={clickAdd}>출석 추가➕</Add>
      </Head>
      <CardWrapper>
        <TodayLabel>오늘 | 2026-01-01</TodayLabel>
        {tmpList.map((tmp, index) => (
          <CheckinCard key={index} {...tmp} />
        ))}
      </CardWrapper>

      {isShowModal && (
        <AddCheckinModal
          onCancel={clickClose}
          onConfirm={() => handleConfirm("user id")}
        />
      )}
    </Container>
  );
}

export default HomeTodayList;
