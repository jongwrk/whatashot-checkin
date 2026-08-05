import { useNavigate } from "react-router-dom";
//
import { useEffect, useState } from "react";
import styled from "styled-components";
import {
  GColoredWrapper,
  GContainer,
  GHead,
  GLButton,
  GRButton,
  GTitle,
} from "../../../common/global.style";
import { SPACING } from "../../../common/theme";
import CEmpty from "../../../component/CEmpty";
import { useLoadingStore } from "../../../store/loading";
import AddCheckinModal from "../component/AddCheckinModal";
import CheckinCard from "../component/CheckinCard";
import { Label } from "../home.style";

const TodayLabel = styled(Label)`
  text-align: center;
  margin-block: ${SPACING.S};
  align-content: start;
`;

function HomeTodayList() {
  const tmpList = [
    {
      gender: "male",
      name: "김김김",
      ticket: "주 2회 | 총 8회",
      remainCount: 8,
      dt: "2026-12-31",
      isCheckined: true,
    },
    {
      gender: "female",
      name: "김김김",
      ticket: "주 2회 | 총 8회",
      remainCount: 8,
      dt: "2026-12-31",
      isCheckined: false,
    },
    {
      gender: "male",
      name: "김김김",
      ticket: "주 2회 | 총 8회",
      remainCount: 8,
      dt: "2026-12-31",
      isCheckined: true,
    },
    {
      gender: "female",
      name: "김김김",
      ticket: "주 2회 | 총 8회",
      remainCount: 8,
      dt: "2026-12-31",
      isCheckined: false,
    },
  ];

  const nav = useNavigate();

  const { testLoading } = useLoadingStore();

  const [isShowModal, setIsShowModal] = useState(false);

  function clickBack() {
    nav("/home", { replace: true });
  }

  function clickAdd() {
    setIsShowModal(true);
  }

  function clickClose() {
    setIsShowModal(false);
  }

  function clickSubmit(idList: string[]) {
    if (idList.length) {
      console.log(idList);
    }

    clickClose();
    testLoading();
  }

  useEffect(() => {
    testLoading();
  }, []);

  return (
    <GContainer>
      <GHead>
        <GLButton onClick={clickBack}>⬅️뒤로가기</GLButton>
        <GTitle>출석 (8 / 10명)</GTitle>
        <GRButton onClick={clickAdd}>출석 추가➕</GRButton>
      </GHead>
      <GColoredWrapper>
        <TodayLabel>오늘 | 2026-01-01</TodayLabel>
        {tmpList.length > 0 ? (
          <>
            {tmpList.map((data, index) => (
              <CheckinCard key={index} data={data} />
            ))}
          </>
        ) : (
          <CEmpty>⚠️ 출석 예정 회원이 없습니다.</CEmpty>
        )}
      </GColoredWrapper>

      {isShowModal && (
        <AddCheckinModal
          onCancel={clickClose}
          onSubmit={clickSubmit}
        />
      )}
    </GContainer>
  );
}

export default HomeTodayList;
