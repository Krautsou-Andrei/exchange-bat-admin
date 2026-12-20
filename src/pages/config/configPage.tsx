import SyncIcon from "@mui/icons-material/Sync";
import { Box, Button as MuiButton } from "@mui/material";
import { useQueryClient } from "@tanstack/react-query";
import type { FC } from "react";
import {
  ArrayInput,
  BooleanInput,
  NumberInput,
  PasswordInput,
  ResourceContextProvider,
  SelectInput,
  SimpleForm,
  SimpleFormIterator,
  TextInput,
  useNotify,
} from "react-admin";
import { useWatch } from "react-hook-form";

import { QUERY_KEYS } from "@/model/consts/queryKeys";

import apiInstance from "@/api/axiosInstance";
import {
  type UpdateConfigRequest,
  useGetProjectConfig,
} from "@/api/entities/projectConfig";
import { PROJECT_CONFIG_API } from "@/api/entities/projectConfig/endpoints";
import { useUpdateProjectConfig } from "@/api/entities/projectConfig/hooks/useUpdateProjectConfig";

import { UTC_OFFSET_CHOICES } from "@/shared/constants/time-zones";
import { FormToolbar } from "@/shared/ui/form-toolbar";

import { useAdminStore } from "@/entities/admin/model/store/admin.store";
import { ADMIN_ROLES } from "@/entities/admin/model/types/admin.type";

type ReferralDefaultTarget = "refLevel1" | "refLevel2" | "refTransaction";

const RATE_UPDATE_SCHEDULE_CHOICES = [
  { id: "CUSTOM", name: "По списку времени" },
  { id: "DAILY", name: "Ежедневно" },
  { id: "HOURLY", name: "Ежечасно" },
];

const ApplyReferralDefaultButton: FC<{
  source: string;
  target: ReferralDefaultTarget;
  label: string;
}> = ({ source, target, label }) => {
  const notify = useNotify();
  const queryClient = useQueryClient();
  const value = useWatch({ name: source });

  const handleApply = async () => {
    const numericValue = Number(value);

    if (!Number.isFinite(numericValue)) {
      notify("Введите корректный процент", { type: "warning" });
      return;
    }

    const confirmed = window.confirm(
      `Установить ${numericValue}% всем пользователям для «${label}»?`,
    );

    if (!confirmed) return;

    try {
      const result = await PROJECT_CONFIG_API.applyReferralDefaultToAllUsers({
        target,
        value: numericValue,
      });

      notify(
        `Обновлено пользователей: ${result.updatedUsers}. Новое значение: ${result.value}%`,
        { type: "success" },
      );
      await queryClient.invalidateQueries({
        queryKey: [QUERY_KEYS.PROJECT_CONFIG.GET],
      });
    } catch (error) {
      notify(
        error instanceof Error
          ? error.message
          : "Не удалось установить процент всем пользователям",
        { type: "error" },
      );
    }
  };

  return (
    <Box sx={{ mt: -1, mb: 2, width: "100%" }}>
      <MuiButton variant="outlined" size="small" onClick={handleApply}>
        установить всем
      </MuiButton>
    </Box>
  );
};

const RecalculateReferralPaymentsButton: FC = () => {
  const role = useAdminStore((state) => state.role);
  const notify = useNotify();

  if (role !== ADMIN_ROLES.SUPER_ADMIN) return null;

  const handleRecalculate = async () => {
    if (
      !window.confirm(
        "Пересчитать все реферальные начисления по успешным обменам? Балансы будут скорректированы на разницу.",
      )
    ) {
      return;
    }
    try {
      const { data } = await apiInstance.post<{
        processedExchanges: number;
        recalculatedPayments: number;
        skipped: Array<{ exchangeId: string; reason: string }>;
      }>("/admin/referrals/recalculate");
      const skipped = data.skipped || [];
      notify(
        `Пересчитано начислений: ${data.recalculatedPayments}. Обменов обработано: ${data.processedExchanges}.${skipped.length ? ` Пропущено: ${skipped.length}.` : ""}`,
        { type: skipped.length ? "warning" : "success" },
      );
    } catch (error) {
      notify(
        error instanceof Error
          ? error.message
          : "Не удалось пересчитать реферальные начисления",
        { type: "error" },
      );
    }
  };

  return (
    <Box sx={{ mt: 2, mb: 2, width: "100%" }}>
      <MuiButton color="warning" variant="outlined" onClick={handleRecalculate}>
        Пересчитать реферальные выплаты в USDT
      </MuiButton>
    </Box>
  );
};

export const ConfigPage: FC = () => {
  const { data: projectConfig } = useGetProjectConfig();
  const { mutateAsync: updateProjectConfig } = useUpdateProjectConfig();
  const notify = useNotify();

  if (!projectConfig) return null;

  const handleSubmit = async (
    values: UpdateConfigRequest & {
      bitazzaRateUpdateTimesItems?: Array<{ time?: string }>;
      cbrRateUpdateTimesItems?: Array<{ time?: string }>;
      rapiraRateUpdateTimesItems?: Array<{ time?: string }>;
      abcexRateUpdateTimesItems?: Array<{ time?: string }>;
    },
  ) => {
    await updateProjectConfig({
      ...values,
      bitazzaRateUpdateTimes: (values.bitazzaRateUpdateTimesItems || [])
        .map((item) => item.time)
        .filter(Boolean) as string[],
      cbrRateUpdateTimes: (values.cbrRateUpdateTimesItems || [])
        .map((item) => item.time)
        .filter(Boolean) as string[],
      rapiraRateUpdateTimes: (values.rapiraRateUpdateTimesItems || [])
        .map((item) => item.time)
        .filter(Boolean) as string[],
      abcexRateUpdateTimes: (values.abcexRateUpdateTimesItems || [])
        .map((item) => item.time)
        .filter(Boolean) as string[],
    });
  };

  const handleSyncRates = async () => {
    try {
      const { data } = await apiInstance.post<{
        data: Array<{ source: string; success: boolean; error?: string }>;
      }>("/admin/rates/sync");
      const rows = data.data || [];
      const failed = rows.filter((row) => !row.success);
      if (failed.length) {
        notify(
          `Синхронизация частично выполнена. Ошибки: ${failed
            .map((row) => `${row.source}: ${row.error}`)
            .join("; ")}`,
          { type: "warning" },
        );
        return;
      }
      notify("Курсы синхронизированы", { type: "success" });
    } catch (error) {
      notify(
        error instanceof Error
          ? error.message
          : "Не удалось синхронизировать курсы",
        { type: "error" },
      );
    }
  };

  const handleExportDidit = async () => {
    try {
      const { data } = await apiInstance.post<{
        data: {
          total: number;
          exported: number;
          failed: number;
          errors?: Array<{ userId: string; error: string }>;
        };
      }>("/admin/didit/export-unexported");
      const result = data.data;

      if (result.failed) {
        notify(
          `Didit синхронизирован частично: ${result.exported}/${result.total}. Ошибок: ${result.failed}`,
          { type: "warning" },
        );
        return;
      }

      notify(`Didit синхронизирован: ${result.exported}/${result.total}`, {
        type: "success",
      });
    } catch (error) {
      notify(
        error instanceof Error
          ? error.message
          : "Не удалось выгрузить Didit данные",
        { type: "error" },
      );
    }
  };

  return (
    <ResourceContextProvider value="config">
      <Box
        sx={{
          display: "flex",
          gap: 1,
          justifyContent: "flex-start",
          flexWrap: "wrap",
          px: { xs: 2, sm: 3 },
          pt: { xs: 2, sm: 3 },
          pb: 1,
        }}
      >
        <MuiButton
          variant="contained"
          startIcon={<SyncIcon />}
          onClick={handleSyncRates}
          sx={{ width: { xs: "100%", sm: "auto" } }}
        >
          обновить курсы
        </MuiButton>
        <MuiButton
          variant="outlined"
          onClick={handleExportDidit}
          sx={{ width: { xs: "100%", sm: "auto" } }}
        >
          синхронизировать Didit KYC
        </MuiButton>
      </Box>
      <SimpleForm
        toolbar={<FormToolbar />}
        onSubmit={handleSubmit}
        defaultValues={{
          apiKey: projectConfig.apiKey || "",
          webhookSecret: projectConfig.webhookSecret || "",
          workflowId: projectConfig.workflowId || "",
          telegramChannelUrl: projectConfig.telegramChannelUrl || "",
          telegramBotUrl: projectConfig.telegramBotUrl || "",
          telegramMiniAppUrl: projectConfig.telegramMiniAppUrl || "",
          whatsappUrl: projectConfig.whatsappUrl || "",
          diditExportTelegramChatId:
            projectConfig.diditExportTelegramChatId || "",
          errorLogTelegramChatId: projectConfig.errorLogTelegramChatId || "",
          referralSecondLevelEnabled:
            projectConfig.referralSecondLevelEnabled ?? true,
          defaultReferralExchangeLevel1Percent:
            projectConfig.defaultReferralExchangeLevel1Percent ?? 0.4,
          defaultReferralExchangeLevel2Percent:
            projectConfig.defaultReferralExchangeLevel2Percent ?? 0.1,
          defaultReferralTransferPercent:
            projectConfig.defaultReferralTransferPercent ?? 20,
          supportContactUsername: projectConfig.supportContactUsername || "",
          aboutUrl: projectConfig.aboutUrl || "",
          aboutLabel: projectConfig.aboutLabel || "",
          transactionMinCommission: projectConfig.transactionMinCommission || 0,
          amlCheckCost: projectConfig.amlCheckCost || 0,
          exchangeWorkStartTime: projectConfig.exchangeWorkStartTime || "10:00",
          exchangeWorkEndTime: projectConfig.exchangeWorkEndTime || "23:30",
          exchangeWorkTimeZone: projectConfig.exchangeWorkTimeZone || "UTC+7",
          rubUsdtRateSource: projectConfig.rubUsdtRateSource || "CBR",
          rubUsdtPairRateSource: projectConfig.rubUsdtPairRateSource || "CBR",
          adminQrPaymentProvider:
            projectConfig.adminQrPaymentProvider ||
            projectConfig.rubPaymentProvider ||
            "CBR",
          staffQrPaymentProvider:
            projectConfig.staffQrPaymentProvider ||
            projectConfig.rubPaymentProvider ||
            "CBR",
          multiflowTestMode: projectConfig.multiflowTestMode ?? false,
          cbrCostMarkupPercent: projectConfig.cbrCostMarkupPercent ?? 5,
          rapiraCostMarkupPercent: projectConfig.rapiraCostMarkupPercent ?? 3,
          abcexCostMarkupPercent: projectConfig.abcexCostMarkupPercent ?? 3,
          cbrMarginPercent: projectConfig.cbrMarginPercent ?? 2,
          rapiraMarginPercent: projectConfig.rapiraMarginPercent ?? 2,
          abcexMarginPercent: projectConfig.abcexMarginPercent ?? 2,
          cbrPairCostMarkupPercent: projectConfig.cbrPairCostMarkupPercent ?? 5,
          rapiraPairCostMarkupPercent:
            projectConfig.rapiraPairCostMarkupPercent ?? 3,
          abcexPairCostMarkupPercent:
            projectConfig.abcexPairCostMarkupPercent ?? 3,
          cbrPairMarginPercent: projectConfig.cbrPairMarginPercent ?? 2,
          rapiraPairMarginPercent: projectConfig.rapiraPairMarginPercent ?? 2,
          abcexPairMarginPercent: projectConfig.abcexPairMarginPercent ?? 2,
          binanceCostMarkupPercent:
            projectConfig.binanceCostMarkupPercent ?? 0.25,
          binanceMarginPercent: projectConfig.binanceMarginPercent ?? 2,
          vexoMarginPercent: projectConfig.vexoMarginPercent ?? 4,
          reverseDiscountPercent: projectConfig.reverseDiscountPercent ?? 15,
          rubThbMethodDelta: projectConfig.rubThbMethodDelta ?? 0.03,
          usdThbMethodDelta: projectConfig.usdThbMethodDelta ?? -0.3,
          bitazzaRateUpdateTimesItems: (
            projectConfig.bitazzaRateUpdateTimes || ["08:00", "15:00", "19:00"]
          ).map((time) => ({ time })),
          cbrRateUpdateTimesItems: (
            projectConfig.cbrRateUpdateTimes || ["06:00", "10:00"]
          ).map((time) => ({ time })),
          rapiraRateUpdateTimesItems: (
            projectConfig.rapiraRateUpdateTimes || ["06:00", "10:00"]
          ).map((time) => ({ time })),
          abcexRateUpdateTimesItems: (
            projectConfig.abcexRateUpdateTimes || ["06:00", "10:00"]
          ).map((time) => ({ time })),
          cbrRateUpdateSchedule:
            projectConfig.cbrRateUpdateSchedule || "CUSTOM",
          rapiraRateUpdateSchedule:
            projectConfig.rapiraRateUpdateSchedule || "CUSTOM",
          abcexRateUpdateSchedule:
            projectConfig.abcexRateUpdateSchedule || "CUSTOM",
          binanceRateUpdateSchedule:
            projectConfig.binanceRateUpdateSchedule || "CUSTOM",
          rateAutoUpdateAllSourcesTogether:
            projectConfig.rateAutoUpdateAllSourcesTogether ?? true,
          rateAutoUpdateEnabled: projectConfig.rateAutoUpdateEnabled ?? true,
        }}
      >
        <RecalculateReferralPaymentsButton />
        <PasswordInput source="apiKey" label="Didit API key" fullWidth />
        <PasswordInput
          source="webhookSecret"
          label="Didit webhook secret"
          fullWidth
        />
        <TextInput source="workflowId" label="Didit workflow ID" fullWidth />
        <TextInput
          source="telegramChannelUrl"
          label="Канал Telegram"
          fullWidth
        />
        <TextInput
          source="telegramBotUrl"
          label="Ссылка «Обменять в Telegram»"
          helperText="Полная ссылка вида https://t.me/username"
          fullWidth
        />
        <TextInput
          source="telegramMiniAppUrl"
          label="Ссылка «Перейти в приложение»"
          helperText="Полная ссылка на Telegram Mini App"
          fullWidth
        />
        <TextInput
          source="whatsappUrl"
          label="Ссылка «Обменять в WhatsApp»"
          helperText="Полная ссылка вида https://wa.me/… или https://api.whatsapp.com/…"
          fullWidth
        />
        <TextInput
          source="diditExportTelegramChatId"
          label="Telegram chat/channel для выгрузки Didit KYC"
          helperText="Бот должен быть администратором. Можно указать @username, -100..., ссылку t.me/c/... или id канала."
          fullWidth
        />
        <TextInput
          source="errorLogTelegramChatId"
          label="Telegram-супергруппа логов"
          helperText="Только ID вида -100… . В группе включите «Темы» и добавьте основного бота администратором с правами писать сообщения и управлять темами."
          fullWidth
        />
        <BooleanInput
          source="referralSecondLevelEnabled"
          label="Начислять награды рефералам второго уровня"
          helperText="Если выключено, награда начисляется только рефералу первого уровня."
          fullWidth
        />
        <NumberInput
          source="defaultReferralExchangeLevel1Percent"
          label="Новые рефералы: обмены, 1 уровень, %"
          helperText="Процент по умолчанию для новых пользователей. Уже созданных пользователей не меняет."
          fullWidth
          min={0}
        />
        <ApplyReferralDefaultButton
          source="defaultReferralExchangeLevel1Percent"
          target="refLevel1"
          label="обмены, 1 уровень"
        />
        <NumberInput
          source="defaultReferralExchangeLevel2Percent"
          label="Новые рефералы: обмены, 2 уровень, %"
          helperText="Используется при начислении второго уровня, если он включен."
          fullWidth
          min={0}
        />
        <ApplyReferralDefaultButton
          source="defaultReferralExchangeLevel2Percent"
          target="refLevel2"
          label="обмены, 2 уровень"
        />
        <NumberInput
          source="defaultReferralTransferPercent"
          label="Новые рефералы: переводы, %"
          helperText="Процент от комиссии перевода по умолчанию для новых пользователей."
          fullWidth
          min={0}
        />
        <ApplyReferralDefaultButton
          source="defaultReferralTransferPercent"
          target="refTransaction"
          label="переводы"
        />
        <TextInput
          source="supportContactUsername"
          label="Контакт поддержки"
          fullWidth
        />
        <TextInput source="aboutUrl" label="Ссылка О нас" fullWidth />
        <TextInput
          source="aboutLabel"
          label="Название ссылки О нас"
          fullWidth
        />
        <NumberInput
          source="transactionMinCommission"
          label="Минимальная комиссия переводов"
          fullWidth
          min={0}
        />
        <NumberInput
          source="amlCheckCost"
          label="AML wallet check cost"
          fullWidth
          min={0}
        />
        <TextInput
          source="exchangeWorkStartTime"
          label="Начало приема обменов"
          fullWidth
          type="time"
        />
        <TextInput
          source="exchangeWorkEndTime"
          label="Конец приема обменов"
          fullWidth
          type="time"
        />
        <SelectInput
          source="exchangeWorkTimeZone"
          label="Часовой пояс рабочего времени"
          fullWidth
          choices={UTC_OFFSET_CHOICES}
        />
        <BooleanInput
          source="rateAutoUpdateEnabled"
          label="Включить автоматическую синхронизацию курсов по расписанию"
          helperText="Если выключено, курсы можно обновлять только вручную кнопкой синхронизации или через бота."
          fullWidth
        />
        <BooleanInput
          source="multiflowTestMode"
          label="MultiFlow: тестовый режим"
          helperText="Для новых QR MultiFlow используется MULTIFLOW_TEST_API_KEY вместо боевого ключа."
        />
        <BooleanInput
          source="rateAutoUpdateAllSourcesTogether"
          label="Синхронизировать все источники сразу"
          helperText="Если включено, при срабатывании любого расписания обновляются ЦБ, Rapira, ABCEX, Binance TH и остальные API-курсы. Если выключено — обновляется только сработавший источник, остальные берутся из сохранённых значений."
          fullWidth
        />
        <SelectInput
          source="binanceRateUpdateSchedule"
          label="Binance TH: режим автоматической проверки"
          choices={RATE_UPDATE_SCHEDULE_CHOICES}
          fullWidth
        />
        <ArrayInput
          source="bitazzaRateUpdateTimesItems"
          label="Время проверки Binance TH USDT/THB (Бангкок, UTC+7)"
          helperText="Для режима «Ежедневно» используется первое время. Для режима «Ежечасно» список игнорируется."
        >
          <SimpleFormIterator inline>
            <TextInput source="time" label="Время" type="time" />
          </SimpleFormIterator>
        </ArrayInput>
        <SelectInput
          source="cbrRateUpdateSchedule"
          label="ЦБ: режим автоматической проверки"
          choices={RATE_UPDATE_SCHEDULE_CHOICES}
          fullWidth
        />
        <ArrayInput
          source="cbrRateUpdateTimesItems"
          label="Время проверки ЦБ USD/RUB (Москва, UTC+3)"
          helperText="Для режима «Ежедневно» используется первое время. Для режима «Ежечасно» список игнорируется."
        >
          <SimpleFormIterator inline>
            <TextInput source="time" label="Время" type="time" />
          </SimpleFormIterator>
        </ArrayInput>
        <SelectInput
          source="rapiraRateUpdateSchedule"
          label="Rapira: режим автоматической проверки"
          choices={RATE_UPDATE_SCHEDULE_CHOICES}
          fullWidth
        />
        <ArrayInput
          source="rapiraRateUpdateTimesItems"
          label="Время проверки Rapira USDT/RUB (Москва, UTC+3)"
          helperText="Для режима «Ежедневно» используется первое время. Для режима «Ежечасно» список игнорируется."
        >
          <SimpleFormIterator inline>
            <TextInput source="time" label="Время" type="time" />
          </SimpleFormIterator>
        </ArrayInput>
        <SelectInput
          source="abcexRateUpdateSchedule"
          label="ABCEX: режим автоматической проверки"
          choices={RATE_UPDATE_SCHEDULE_CHOICES}
          fullWidth
        />
        <ArrayInput
          source="abcexRateUpdateTimesItems"
          label="Время проверки ABCEX USDT/RUB (Москва, UTC+3)"
          helperText="Для режима «Ежедневно» используется первое время. Для режима «Ежечасно» список игнорируется."
        >
          <SimpleFormIterator inline>
            <TextInput source="time" label="Время" type="time" />
          </SimpleFormIterator>
        </ArrayInput>
        <SelectInput
          source="rubUsdtRateSource"
          label="Источник RUB/USDT для расчёта"
          helperText="ЦБ, Rapira и ABCEX запрашиваются параллельно, а для расчёта используется выбранный источник."
          choices={[
            { id: "CBR", name: "ЦБ" },
            { id: "RAPIRA", name: "Rapira" },
            { id: "ABCEX", name: "ABCEX" },
          ]}
          fullWidth
        />
        <SelectInput
          source="adminQrPaymentProvider"
          label="Провайдер QR администратора"
          helperText="Используется для QR, созданных администратором, в том числе при отправке QR из админки или канала."
          choices={[
            { id: "CBR", name: "ЦБ / SBP" },
            { id: "RAPIRA", name: "Rapira / NSPK" },
            { id: "ARBIPAY", name: "ARBIPAY / SBP RUB" },
            { id: "TWO_CAN", name: "2can / SBP RUB" },
            { id: "MULTIFLOW", name: "MultiFlow / SBP RUB" },
            { id: "DOVERKAPAY", name: "DoverkaPay / SBP RUB" },
          ]}
          fullWidth
        />
        <SelectInput
          source="staffQrPaymentProvider"
          label="Провайдер QR менеджера, продавца и Mini App"
          helperText="Используется для QR менеджера, продавца и обменов, созданных в Mini App."
          choices={[
            { id: "CBR", name: "ЦБ / SBP" },
            { id: "RAPIRA", name: "Rapira / NSPK" },
            { id: "ARBIPAY", name: "ARBIPAY / SBP RUB" },
            { id: "TWO_CAN", name: "2can / SBP RUB" },
            { id: "MULTIFLOW", name: "MultiFlow / SBP RUB" },
            { id: "DOVERKAPAY", name: "DoverkaPay / SBP RUB" },
          ]}
          fullWidth
        />
        <NumberInput
          source="cbrCostMarkupPercent"
          label="ЦБ: процент себестоимости"
          helperText="По умолчанию 5%. Используется для расчёта себестоимости USD/RUB."
          fullWidth
        />
        <NumberInput
          source="rapiraCostMarkupPercent"
          label="Rapira: процент себестоимости"
          helperText="По умолчанию 3%. Используется для расчёта себестоимости USDT/RUB при выбранном источнике Rapira."
          fullWidth
        />
        <NumberInput
          source="abcexCostMarkupPercent"
          label="ABCEX: процент себестоимости"
          helperText="По умолчанию 3%. Используется для расчёта себестоимости USDT/RUB при выбранном источнике ABCEX."
          fullWidth
        />
        <NumberInput
          source="cbrMarginPercent"
          label="ЦБ: процент маржи"
          helperText="По умолчанию 2%. Используется для расчёта остальных направлений через RUB/USDT."
          fullWidth
        />
        <NumberInput
          source="rapiraMarginPercent"
          label="Rapira: процент маржи"
          helperText="По умолчанию 2%. Добавляется к себестоимости Rapira для расчёта остальных направлений."
          fullWidth
        />
        <NumberInput
          source="abcexMarginPercent"
          label="ABCEX: процент маржи"
          helperText="По умолчанию 2%. Добавляется к себестоимости ABCEX для расчёта остальных направлений."
          fullWidth
        />
        <SelectInput
          source="rubUsdtPairRateSource"
          label="Источник RUB/USDT для пары RUB↔USD ONLINE"
          helperText="Этот источник используется для курса самой пары RUB↔USD ONLINE, который видит пользователь и который берется для QR."
          choices={[
            { id: "CBR", name: "ЦБ" },
            { id: "RAPIRA", name: "Rapira" },
            { id: "ABCEX", name: "ABCEX" },
          ]}
          fullWidth
        />
        <NumberInput
          source="cbrPairCostMarkupPercent"
          label="Пара RUB↔USD: ЦБ себестоимость, %"
          helperText="Используется только для установки курса пары RUB↔USD ONLINE, если выбран источник ЦБ."
          fullWidth
        />
        <NumberInput
          source="rapiraPairCostMarkupPercent"
          label="Пара RUB↔USD: Rapira себестоимость, %"
          helperText="Используется только для установки курса пары RUB↔USD ONLINE, если выбран источник Rapira."
          fullWidth
        />
        <NumberInput
          source="abcexPairCostMarkupPercent"
          label="Пара RUB↔USD: ABCEX себестоимость, %"
          helperText="Используется только для установки курса пары RUB↔USD ONLINE, если выбран источник ABCEX."
          fullWidth
        />
        <NumberInput
          source="cbrPairMarginPercent"
          label="Пара RUB↔USD: ЦБ маржа, %"
          helperText="Используется только для установки курса пары RUB↔USD ONLINE, если выбран источник ЦБ."
          fullWidth
        />
        <NumberInput
          source="rapiraPairMarginPercent"
          label="Пара RUB↔USD: Rapira маржа, %"
          helperText="Используется только для установки курса пары RUB↔USD ONLINE, если выбран источник Rapira."
          fullWidth
        />
        <NumberInput
          source="abcexPairMarginPercent"
          label="Пара RUB↔USD: ABCEX маржа, %"
          helperText="Используется только для установки курса пары RUB↔USD ONLINE, если выбран источник ABCEX."
          fullWidth
        />
        <NumberInput
          source="binanceCostMarkupPercent"
          label="Binance TH: процент себестоимости"
          helperText="По умолчанию 0.25%. Используется для расчёта себестоимости USD/THB."
          fullWidth
        />
        <NumberInput
          source="binanceMarginPercent"
          label="Binance TH: процент маржи"
          helperText="По умолчанию 2%. Для USD ONLINE → THB итоговый процент = себестоимость минус маржа."
          fullWidth
        />
        <NumberInput
          source="vexoMarginPercent"
          label="Vexo VND: процент маржи"
          helperText="По умолчанию 4%. Добавляется к себестоимости USDT/VND для USD ONLINE → VND."
          fullWidth
        />
        <NumberInput
          source="reverseDiscountPercent"
          label="Скидка для обратных направлений, %"
          helperText="По умолчанию 15%. Применяется к USD ONLINE → RUB, THB → USD ONLINE и THB → RUB."
          fullWidth
        />
        <NumberInput
          source="rubThbMethodDelta"
          label="RUB → THB: корректировка для диапазонов с банкоматом"
          helperText="По умолчанию +0.03. Добавляется к курсу только у диапазонов, где выбран банкомат."
          fullWidth
        />
        <NumberInput
          source="usdThbMethodDelta"
          label="USD ONLINE → THB: корректировка для диапазонов с банкоматом"
          helperText="По умолчанию -0.3. Применяется только у диапазонов, где выбран банкомат."
          fullWidth
        />
      </SimpleForm>
    </ResourceContextProvider>
  );
};
