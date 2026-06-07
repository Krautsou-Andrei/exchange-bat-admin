import type { JSX } from "react";
import {
  AppBar,
  type AppBarProps,
  Title,
  TopToolbar,
  useGetOne,
} from "react-admin";

export const CustomAppBar = (props: JSX.IntrinsicAttributes & AppBarProps) => {
  const { data, isLoading } = useGetOne("balance", { id: 1 });

  return (
    <AppBar className="" {...props}>
      <Title />
      <TopToolbar className="w-full items-center">
        {!isLoading && (
          <div className="self-center pt-1">{`Баланc: ${data?.data.balance} ${data?.data.currency}`}</div>
        )}
      </TopToolbar>
    </AppBar>
  );
};
