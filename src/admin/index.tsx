import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet";
import AdminPanelSettingsIcon from "@mui/icons-material/AdminPanelSettings";
import ApiIcon from "@mui/icons-material/Api";
// import CellTowerIcon from "@mui/icons-material/CellTower";
import CreditCardIcon from "@mui/icons-material/CreditCard";
import CurrencyExchangeIcon from "@mui/icons-material/CurrencyExchange";
import GroupsIcon from "@mui/icons-material/Groups";
import MessageIcon from "@mui/icons-material/Message";
import PaymentIcon from "@mui/icons-material/Payment";
import PersonIcon from "@mui/icons-material/Person";
import PointOfSaleIcon from "@mui/icons-material/PointOfSale";
import SettingsIcon from "@mui/icons-material/Settings";
import SmartToyIcon from "@mui/icons-material/SmartToy";
import StorefrontIcon from "@mui/icons-material/Storefront";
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
import {
  ExchangeApiAccountCreate,
  ExchangeApiAccountEdit,
  ExchangeApiAccountList,
} from "@/pages/exchange-api-accounts";
import {
  ExchangeMethodCreate,
  ExchangeMethodEdit,
  ExchangeMethodList,
} from "@/pages/exchange-methods";
import { ExchangeCreate } from "@/pages/exchange/exchangeCreate/exchangeCreate";
import { ExchangeEdit } from "@/pages/exchange/exchangeEdit/exchangeEdit";
import { ExchangeList } from "@/pages/exchange/exchangeList/exchangeList";
import { ExchangeShow } from "@/pages/exchange/exchangeShow/exchangeShow";
import { ExternalPaymentInvoiceList } from "@/pages/external-payment-invoices";
import {
  ExternalPaymentPartnerCreate,
  ExternalPaymentPartnerEdit,
  ExternalPaymentPartnerList,
} from "@/pages/external-payment-partners";
import {
  ExternalPaymentServiceCreate,
  ExternalPaymentServiceEdit,
  ExternalPaymentServiceList,
} from "@/pages/external-payment-services";
import { OfficeCreate, OfficeEdit, OfficeList } from "@/pages/offices";
import {
  OfflineCashDeskCreate,
  OfflineCashDeskEdit,
  OfflineCashDeskList,
  OfflineCashExchangeList,
  OfflineCashMovementList,
  OfflineCashSettingsEdit,
  OfflineCashSettingsList,
  OfflineCashierCreate,
  OfflineCashierList,
} from "@/pages/offline-cash";
import {
  QrBotStaffCreate,
  QrBotStaffEdit,
  QrBotStaffList,
} from "@/pages/qr-bot-staff";
import {
  QrExchangeWalletCreate,
  QrExchangeWalletEdit,
  QrExchangeWalletList,
} from "@/pages/qr-exchange-wallets";
import { RateCreate, RateEdit, RateList } from "@/pages/rates";
import {
  TelegramBotCreate,
  TelegramBotEdit,
  TelegramBotList,
} from "@/pages/telegram-bots";
import {
  TelegramButtonEdit,
  TelegramButtonList,
} from "@/pages/telegram-buttons";
import {
  TelegramMessageEdit,
  TelegramMessageList,
} from "@/pages/telegram-messages";
import {
  TelegramPostCreate,
  TelegramPostEdit,
  TelegramPostList,
} from "@/pages/telegram-posts";
import { TransactionCreate } from "@/pages/transactions/transactionCreate/transactionCreate";
import { TransactionEdit } from "@/pages/transactions/transactionEdit/transactionEdit";
import { TransactionList } from "@/pages/transactions/transactionList/transactionList";
import { TransactionShow } from "@/pages/transactions/transactionShow/transactionShow";
import { UserCreate } from "@/pages/users/userCreate/userCreate";
import { UserEdit } from "@/pages/users/userEdit/userEdit";
import { UserList } from "@/pages/users/userList/userList";
import { UserShow } from "@/pages/users/userShow/userShow";
import { WithdrawEdit } from "@/pages/withdraw/withdraw-edit/withdraw-edit";
import { WithdrawList } from "@/pages/withdraw/withdraw-list/withdraw-list";
import { WithdrawShow } from "@/pages/withdraw/withdraw-show/withdraw-show";

import { MobileAdminTables } from "@/shared/ui/mobile-admin-tables";

import authProvider from "./authProvider";
import { dataProvider } from "./dataProvider";
import { i18nProvider } from "./i18nProvider";
import { LoginPage } from "./login-page";
import { useInitAdmin } from "./model/hooks/useInitAdminRole";
import { useAdminStore } from "@/entities/admin/model/store/admin.store";
import { ADMIN_ROLES } from "@/entities/admin/model/types/admin.type";

const theme = defaultDarkTheme;

const MyMenu = () => {
  const role = useAdminStore((state) => state.role);
  const canEditConfig =
    role === ADMIN_ROLES.ADMIN || role === ADMIN_ROLES.SUPER_ADMIN;

  return (
    <Menu>
      <Menu.ResourceItems />
      {canEditConfig ? (
        <Menu.Item
          to="/config"
          primaryText="Настройки"
          leftIcon={<SettingsIcon />}
        />
      ) : null}
    </Menu>
  );
};

const MyLayout = ({ children }: { children: React.ReactNode }) => (
  <Layout menu={MyMenu}>
    <MobileAdminTables />
    {children}
  </Layout>
);

const App = () => {
  useInitAdmin();
  const role = useAdminStore((state) => state.role);
  const canManageResources =
    role === ADMIN_ROLES.ADMIN || role === ADMIN_ROLES.SUPER_ADMIN;
  const canManageUsers = role === ADMIN_ROLES.OPERATOR || canManageResources;

  return (
    <Admin
      theme={theme}
      layout={MyLayout}
      authProvider={authProvider}
      dataProvider={dataProvider}
      i18nProvider={i18nProvider}
      loginPage={LoginPage}
    >
      {canManageResources && (
        <>
          <CustomRoutes>
            <Route path="/config" element={<ConfigPage />} />
          </CustomRoutes>

          <Resource
            name="rates"
            list={RateList}
            edit={RateEdit}
            create={RateCreate}
            options={{ label: "Курсы валют" }}
            icon={CurrencyExchangeIcon}
          />

          <Resource
            name="offices"
            list={OfficeList}
            edit={OfficeEdit}
            create={OfficeCreate}
            options={{ label: "Офисы" }}
            icon={StorefrontIcon}
          />

          <Resource
            name="exchange-methods"
            list={ExchangeMethodList}
            edit={ExchangeMethodEdit}
            create={ExchangeMethodCreate}
            options={{ label: "Способы обмена" }}
            icon={PaymentIcon}
          />

          <Resource
            name="qr-bot-staff"
            list={QrBotStaffList}
            edit={QrBotStaffEdit}
            create={QrBotStaffCreate}
            options={{ label: "QR менеджеры" }}
            icon={GroupsIcon}
          />
          <Resource
            name="offline-cash-desks"
            list={OfflineCashDeskList}
            edit={OfflineCashDeskEdit}
            create={OfflineCashDeskCreate}
            options={{ label: "Офлайн-кассы" }}
            icon={PointOfSaleIcon}
          />
          <Resource
            name="offline-cash-cashiers"
            list={OfflineCashierList}
            create={OfflineCashierCreate}
            options={{ label: "Кассиры офлайн-касс" }}
            icon={GroupsIcon}
          />
          <Resource
            name="offline-cash-movements"
            list={OfflineCashMovementList}
            options={{ label: "Движения офлайн-касс" }}
            icon={CurrencyExchangeIcon}
          />
          <Resource
            name="offline-cash-exchanges"
            list={OfflineCashExchangeList}
            options={{ label: "Офлайн-обмены" }}
            icon={CurrencyExchangeIcon}
          />
        </>
      )}

      {canManageUsers && (
        <Resource
          name="users"
          list={UserList}
          edit={canManageResources ? UserEdit : undefined}
          show={UserShow}
          create={UserCreate}
          options={{ label: "Пользователи" }}
          icon={PersonIcon}
        />
      )}

      <Resource
        name="transactions"
        list={TransactionList}
        edit={TransactionEdit}
        show={TransactionShow}
        create={TransactionCreate}
        options={{ label: "Переводы" }}
        icon={CurrencyExchangeIcon}
      />

      <Resource
        name="exchange"
        list={ExchangeList}
        edit={ExchangeEdit}
        show={ExchangeShow}
        create={ExchangeCreate}
        options={{ label: "Обмены" }}
        icon={CurrencyExchangeIcon}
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
            name="telegram-messages"
            list={TelegramMessageList}
            edit={TelegramMessageEdit}
            options={{ label: "Telegram тексты" }}
            icon={MessageIcon}
          />
          <Resource
            name="telegram-bots"
            list={TelegramBotList}
            edit={TelegramBotEdit}
            create={TelegramBotCreate}
            options={{ label: "Telegram боты" }}
            icon={SmartToyIcon}
          />
          <Resource
            name="telegram-posts"
            list={TelegramPostList}
            edit={TelegramPostEdit}
            create={TelegramPostCreate}
            options={{ label: "Посты в каналы" }}
            icon={MessageIcon}
          />
          <Resource
            name="exchange-api-accounts"
            list={ExchangeApiAccountList}
            edit={ExchangeApiAccountEdit}
            create={ExchangeApiAccountCreate}
            options={{ label: "API бирж" }}
            icon={AccountBalanceWalletIcon}
          />
          <Resource
            name="qr-exchange-wallets"
            list={QrExchangeWalletList}
            edit={QrExchangeWalletEdit}
            create={QrExchangeWalletCreate}
            options={{ label: "Кошельки бирж QR" }}
            icon={AccountBalanceWalletIcon}
          />
          <Resource
            name="external-payment-services"
            list={ExternalPaymentServiceList}
            edit={ExternalPaymentServiceEdit}
            create={ExternalPaymentServiceCreate}
            options={{ label: "Внешние платежи" }}
            icon={ApiIcon}
          />
          <Resource
            name="external-payment-partners"
            list={ExternalPaymentPartnerList}
            edit={ExternalPaymentPartnerEdit}
            create={ExternalPaymentPartnerCreate}
            options={{ label: "Партнёры платежей" }}
            icon={GroupsIcon}
          />
          <Resource
            name="offline-cash-settings"
            list={OfflineCashSettingsList}
            edit={OfflineCashSettingsEdit}
            options={{ label: "Настройки офлайн-ботов" }}
            icon={SettingsIcon}
          />
          <Resource
            name="external-payment-invoices"
            list={ExternalPaymentInvoiceList}
            options={{ label: "Заявки внешних платежей" }}
            icon={PaymentIcon}
          />
          <Resource
            name="telegram-buttons"
            list={TelegramButtonList}
            edit={TelegramButtonEdit}
            options={{ label: "Telegram кнопки" }}
            icon={MessageIcon}
          />
          <Resource
            name="withdraw"
            list={WithdrawList}
            edit={WithdrawEdit}
            show={WithdrawShow}
            options={{ label: "Запросы на вывод" }}
            icon={CreditCardIcon}
          />
        </>
      )}
    </Admin>
  );
};

export default App;
