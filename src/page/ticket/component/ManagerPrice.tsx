import { useState } from "react";
import {
  GCInput,
  GCInputHead,
  GHWrapper,
} from "../../../common/global.style";
import { COLOR } from "../../../common/theme";
import { DynamicDiv, Unit } from "../ticket.style";

function ManagerPrice({
  data,
}: {
  data: {
    id: string;
    name: string;
    price: number;
  };
}) {
  const [price, setPrice] = useState(data.price);

  return (
    <GHWrapper>
      <GCInputHead>{data.name}</GCInputHead>
      <DynamicDiv display="grid" col="1fr auto" gap="10px">
        <GCInput
          name="price"
          value={price.toLocaleString()}
          $borderColor={COLOR.LIGHT}
          $textAlign="center"
          required
        ></GCInput>
        <Unit>원</Unit>
      </DynamicDiv>
    </GHWrapper>
  );
}

export default ManagerPrice;
