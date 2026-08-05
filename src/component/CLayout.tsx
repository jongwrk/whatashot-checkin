import { Outlet, useNavigate } from "react-router-dom";
import styled from "styled-components";
//
import { useState } from "react";
import {
  GCGenderName,
  GCModalOneButton,
  GCModalTitle,
  GCenterText,
  GInfoWrapper,
  GWrapperMediumWidth,
} from "../common/global.style";
import { COLOR } from "../common/theme";
import CFooter from "./CFooter";
import CHeader from "./CHeader";
import CModal from "./CModal";
import CSelectableCard from "./CSelectableCard";

const Conatiner = styled.div`
  display: grid;
  grid-template-rows: auto 1fr auto;
  height: 100%;
  background-color: ${COLOR.WHITE};
`;

function CLayout({
  isHeader = true,
  isSearch = true,
  isFooter = true,
}: {
  isHeader?: boolean;
  isSearch?: boolean;
  isFooter?: boolean;
}) {
  const tmpResultList = [
    {
      id: "user1",
      name: "홍길동",
      gender: "male",
      phone: "010-1234-1234",
      targetDate: "화, 목, 토",
    },
    {
      id: "user2",
      name: "홍길순",
      gender: "female",
      phone: "010-1234-1234",
      targetDate: "월, 수",
    },
  ];

  const nav = useNavigate();

  const [isShowModal, setIsShowModal] = useState(false);
  const [resultList, setResultList] = useState<
    {
      id: string;
      name: string;
      gender: string;
      phone: string;
      targetDate: string;
    }[]
  >([]);

  function handleSeacrh(keyword: string) {
    if (!keyword) {
      return;
    }

    const result = tmpResultList.find(
      (member) => member.name === keyword,
    );
    if (!result) {
      return;
    }

    setIsShowModal(true);
    setResultList((prev) => (prev = [result]));
  }

  function clickCard() {
    clickClose();

    nav("/member", { replace: true });
  }

  function clickClose() {
    setResultList([]);
    setIsShowModal(false);
  }

  return (
    <Conatiner>
      <CHeader
        isHeader={isHeader}
        isSearch={isSearch}
        onSearch={handleSeacrh}
      />
      <Outlet />
      {isShowModal && (
        <CModal>
          <GCModalTitle>회원 검색 결과</GCModalTitle>

          <GWrapperMediumWidth>
            {resultList.map(
              (
                { id, gender, name, phone, targetDate },
                index,
              ) => (
                <CSelectableCard
                  key={index}
                  id={id}
                  onClick={clickCard}
                >
                  <GInfoWrapper>
                    <GCGenderName $gender={gender}>
                      <span>
                        {gender === "male" ? "남" : "여"}
                      </span>
                      {name}
                    </GCGenderName>
                    <GCenterText>
                      {phone}
                      <br />
                      {targetDate}
                    </GCenterText>
                  </GInfoWrapper>
                </CSelectableCard>
              ),
            )}
          </GWrapperMediumWidth>

          <GCModalOneButton
            $bgColor={COLOR.GREY}
            $color={COLOR.WHITE}
            onClick={clickClose}
          >
            확인
          </GCModalOneButton>
        </CModal>
      )}
      <CFooter isVisible={isFooter} />
    </Conatiner>
  );
}

export default CLayout;
