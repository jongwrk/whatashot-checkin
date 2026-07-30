import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
//
import styled from "styled-components";
import {
  Add,
  Back,
  ColoredWrapper,
  Container,
  Head,
  Title,
} from "../../common/global.style";
import {
  COLOR,
  DEVICE,
  FONTSIZE,
  RADIUS,
  SPACING,
} from "../../common/theme";
import { CButton } from "../../component/CButton";
import CEmpty from "../../component/CEmpty";
import { CSearch } from "../../component/CSearch";
import { useLoadingStore } from "../../store/loading";
import AddMemberModal from "./component/AddMemberModal";
import MemberCard from "./component/MemberCard";
import TableHeader from "./component/TableHeader";

export type FilterType =
  | "all"
  | "pend"
  | "new"
  | "renew"
  | "wait"
  | "exit";

export const MEMBER_STATE: Record<FilterType, string> = {
  all: "전체",
  pend: "결제",
  new: "신규",
  renew: "재등록",
  wait: "대기",
  exit: "탈퇴",
};

export const STATE_COLOR: Record<FilterType, string> = {
  all: `${COLOR.LIGHT}`,
  pend: `${COLOR.LIGHT}`,
  new: `${COLOR.SAFE}`,
  renew: `${COLOR.SAFE}`,
  wait: `${COLOR.LIGHT}`,
  exit: `${COLOR.DANGER}`,
};

type SortType = "asc" | "desc" | null;

type SortKeyType =
  | "name"
  | "expire"
  | "remainDay"
  | "remainCount"
  | null;

const ToolbarWrapper = styled.div`
  display: grid;
  grid-template-columns: auto 1fr;
  background-color: ${COLOR.WHITE};
  align-items: center;
  border-radius: ${RADIUS};
  padding: ${SPACING.XS};

  ${DEVICE.MOBILE} {
    grid-template-columns: 1fr;
    grid-template-rows: 1fr 1fr;
  }
`;

const FilterWrapper = styled.div`
  display: grid;
  grid-template-columns: auto auto auto;
  margin-left: auto;

  ${DEVICE.MOBILE} {
    margin-left: 0;
    margin-right: auto;
  }
`;

const THWrapper = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr 1fr 1.5fr 1fr 1fr 1fr;
  background-color: ${COLOR.WHITE};
  border-radius: ${RADIUS};
  font-size: ${FONTSIZE.SMALL};
  padding: ${SPACING.S};

  ${DEVICE.MOBILE} {
    grid-template-columns: 1.5fr 1fr 1fr 1.5fr;
  }
`;

function MemberIndex() {
  const tmpList: {
    id: string;
    name: string;
    phone: string;
    gender: string;
    state: FilterType;
    manager: string;
    ticket: string;
    targetDate: string;
    expireDt: string;
    remainDay: number;
    remainCount: number;
  }[] = [
    {
      id: "user id",
      name: "홍길동",
      phone: "010-1234-1234",
      gender: "male",
      state: "renew",
      manager: "이윤형",
      ticket: "[정규] 주 1 회 / 총 4 회",
      targetDate: "화, 목",
      expireDt: "2026-12-31",
      remainDay: 30,
      remainCount: 4,
    },
    {
      id: "user id",
      name: "홍길동",
      phone: "010-1234-1234",
      gender: "male",
      state: "exit",
      manager: "이윤형",
      ticket: "[정규] 주 1 회 / 총 4 회",
      targetDate: "화, 목",
      expireDt: "2026-12-31",
      remainDay: 30,
      remainCount: 4,
    },
    {
      id: "user id",
      name: "홍길동",
      phone: "010-1234-1234",
      gender: "female",
      state: "pend",
      manager: "이윤형",
      ticket: "[정규] 주 1 회 / 총 4 회",
      targetDate: "화, 목",
      expireDt: "2026-12-31",
      remainDay: 30,
      remainCount: 4,
    },
  ];

  const nav = useNavigate();

  const { testLoading } = useLoadingStore();

  const [isShowAddModal, setisShowAddModal] =
    useState(false);
  const [sortBy, setSortBy] = useState<SortKeyType>(null);
  const [sortType, setSortType] = useState<SortType>(null);
  const [filterState, setFilterState] =
    useState<FilterType>("all");
  const [filterManager, setFilterManager] = useState("all");

  function clickBack() {
    nav("/home", { replace: true });
  }

  function clickAdd() {
    setisShowAddModal(true);
  }

  function clickClose() {
    setisShowAddModal(false);
  }

  function clickSubmit() {
    clickClose();
  }

  function handleSort(key: SortKeyType) {
    if (sortBy === key) {
      setSortType((prev) =>
        prev === null
          ? "asc"
          : prev === "asc"
            ? "desc"
            : null,
      );
    } else {
      setSortBy(key);
      setSortType("asc");
    }
  }

  useEffect(() => {
    testLoading();
  }, []);

  return (
    <Container>
      <Head>
        <Back onClick={clickBack}>⬅️뒤로가기</Back>
        <Title>회원</Title>
        <Add onClick={clickAdd}>신규 회원 등록➕</Add>
      </Head>

      <ColoredWrapper>
        <ToolbarWrapper>
          <CSearch
            $color={COLOR.GREY}
            $bgColor={COLOR.WHITE}
            $borderColor={COLOR.WHITE}
            placeholder="회원 검색"
          ></CSearch>

          <FilterWrapper>
            {/* 상태: 전체 | 등록 | 신규 | 대기 | 재등록 | 탈퇴 */}
            <CButton $bgColor={COLOR.WHITE}>
              상태▸ {MEMBER_STATE[filterState]}
            </CButton>
            {/* 담당자: 전체 | ... */}
            <CButton $bgColor={COLOR.WHITE}>
              담당자▸ 이윤형
            </CButton>
            {/* 회원권: 전체 | 정규 | 쿠폰 */}
            <CButton $bgColor={COLOR.WHITE}>
              회원권▸ 전체
            </CButton>
          </FilterWrapper>
        </ToolbarWrapper>

        <THWrapper>
          <TableHeader
            label="이름"
            sortType={sortBy === "name" ? sortType : null}
            onClick={() => handleSort("name")}
            align="left"
            isShowMobile={true}
          />
          <TableHeader
            label="상태"
            disabled={true}
            isShowMobile={true}
          />
          <TableHeader
            label="담당자"
            disabled={true}
            isShowMobile={true}
          />
          <TableHeader
            label="회원권"
            disabled={true}
            align="left"
            isShowMobile={true}
          />
          <TableHeader
            label="유효기간"
            sortType={sortBy === "expire" ? sortType : null}
            onClick={() => handleSort("expire")}
            align="left"
          />
          <TableHeader
            label="잔여일수"
            sortType={
              sortBy === "remainDay" ? sortType : null
            }
            onClick={() => handleSort("remainDay")}
          />
          <TableHeader
            label="잔여회차"
            sortType={
              sortBy === "remainCount" ? sortType : null
            }
            onClick={() => handleSort("remainCount")}
          />
        </THWrapper>

        <div
          style={{
            display: "grid",
            gap: "4px",
            alignContent: "center",
          }}
        >
          {tmpList.length > 0 ? (
            tmpList.map((data, index) => (
              <MemberCard
                data={data}
                key={index}
              ></MemberCard>
            ))
          ) : (
            <CEmpty>⚠️ 등록된 회원이 없습니다.</CEmpty>
          )}
        </div>
      </ColoredWrapper>

      {isShowAddModal && (
        <AddMemberModal
          onCancel={clickClose}
          onSubmit={clickSubmit}
        />
      )}
    </Container>
  );
}

export default MemberIndex;
