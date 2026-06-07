import AdminPanelSettingsIcon from "@mui/icons-material/AdminPanelSettings";
// import CellTowerIcon from "@mui/icons-material/CellTower";
import CreditCardIcon from "@mui/icons-material/CreditCard";
import CurrencyExchangeIcon from "@mui/icons-material/CurrencyExchange";
import MessageIcon from "@mui/icons-material/Message";
import PersonIcon from "@mui/icons-material/Person";
// import SettingsIcon from "@mui/icons-material/Settings";
import { deepmerge } from "@mui/utils";
import {
  Admin,
  CustomRoutes,
  Layout,
  Menu,
  Resource,
  defaultDarkTheme,
} from "react-admin";
import { Route } from "react-router-dom";

import { AdminCreate } from "@/pages/admin/adminCreate/adminCreate";
import { AdminEdit } from "@/pages/admin/adminEdit/adminEdit";
import { AdminList } from "@/pages/admin/adminList/adminList";
import { ConfigPage } from "@/pages/config/configPage";
import { PayoutCreate } from "@/pages/payuot/payout-create/payout-create";
import { PayoutList } from "@/pages/payuot/payout-list/payout-list";
import { RateCreate, RateEdit, RateList } from "@/pages/rates";
import {
  TelegramMessageCreate,
  TelegramMessageEdit,
  TelegramMessageList,
} from "@/pages/telegram-messages";
import {
  TelegramButtonCreate,
  TelegramButtonEdit,
  TelegramButtonList,
} from "@/pages/telegram-buttons";
import { UserEdit } from "@/pages/users/userEdit/userEdit";
import { UserList } from "@/pages/users/userList/userList";
import { UserShow } from "@/pages/users/userShow/userShow";
import { WithdrawCreate } from "@/pages/withdraw/withdraw-create/withdraw-create";
import { WithdrawList } from "@/pages/withdraw/withdraw-list/withdraw-list";
import { WithdrawShow } from "@/pages/withdraw/withdraw-show/withdraw-show";

import { useAdminStore } from "@/entities/admin/model/store/admin.store";
import { ADMIN_ROLES } from "@/entities/admin/model/types/admin.type";
import { CustomAppBar } from "@/features/custom-app-bar";

import authProvider from "./authProvider";
import { dataProvider } from "./dataProvider";
import { i18nProvider } from "./i18nProvider";
import { LoginPage } from "./login-page";
import { useInitAdmin } from "./model/hooks/useInitAdminRole";

const theme = deepmerge(defaultDarkTheme, {
  components: {
    RaCreateButton: {
      styleOverrides: {
        root: {
          "&.RaCreateButton-floating": {
            display: "inline-flex",
            position: "relative",
            top: "auto",
            right: "auto",
            left: "auto",
            bottom: "auto",
            width: "22px",
            height: "22px",
            "min-height": "auto",
          },
        },
      },
    },
  },
});

const MyMenu = () => (
  <Menu>
    <Menu.ResourceItems />
  </Menu>
);

const MyLayout = ({ children }: { children: React.ReactNode }) => (
  <Layout menu={MyMenu} appBar={CustomAppBar}>
    {children}
  </Layout>
);

const App = () => {
  useInitAdmin();
  const role = useAdminStore((state) => state.role);

  return (
    <Admin
      theme={theme}
      layout={MyLayout}
      authProvider={authProvider}
      dataProvider={dataProvider}
      i18nProvider={i18nProvider}
      loginPage={LoginPage}
    >
      <CustomRoutes>
        <Route path="/config" element={<ConfigPage />} />
      </CustomRoutes>

      <Resource
        name="users"
        list={UserList}
        edit={UserEdit}
        show={UserShow}
        options={{ label: "Пользователи" }}
        icon={PersonIcon}
      />

      {role === ADMIN_ROLES.SUPER_ADMIN && (
        <>
          <Resource
            name="admin"
            list={AdminList}
            edit={AdminEdit}
            create={AdminCreate}
            options={{ label: "Админы" }}
            icon={AdminPanelSettingsIcon}
          />
          <Resource
            name="rates"
            list={RateList}
            edit={RateEdit}
            create={RateCreate}
            options={{ label: "Курсы валют" }}
            icon={CurrencyExchangeIcon}
          />
          <Resource
            name="telegram-messages"
            list={TelegramMessageList}
            edit={TelegramMessageEdit}
            create={TelegramMessageCreate}
            options={{ label: "Telegram тексты" }}
            icon={MessageIcon}
          />
          <Resource
            name="telegram-buttons"
            list={TelegramButtonList}
            edit={TelegramButtonEdit}
            create={TelegramButtonCreate}
            options={{ label: "Telegram кнопки" }}
            icon={MessageIcon}
          />
          <Resource
            name="withdraw"
            list={WithdrawList}
            show={WithdrawShow}
            create={WithdrawCreate}
            options={{ label: "Запросы на вывод" }}
            icon={CreditCardIcon}
          />
          <Resource
            name="payout"
            list={PayoutList}
            create={PayoutCreate}
            options={{ label: "Вывод RUB" }}
            icon={CreditCardIcon}
          />
        </>
      )}
    </Admin>
  );
};

export default App;
