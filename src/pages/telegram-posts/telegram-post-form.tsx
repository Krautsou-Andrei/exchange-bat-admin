import { Box, Typography } from "@mui/material";
import { useMemo } from "react";
import {
  ArrayInput,
  BooleanInput,
  FormDataConsumer,
  ImageField,
  ImageInput,
  SelectArrayInput,
  SelectInput,
  SimpleForm,
  SimpleFormIterator,
  TextInput,
  required,
  useGetList,
} from "react-admin";
import { useWatch } from "react-hook-form";

import { FormToolbar } from "@/shared/ui/form-toolbar";

import { SendTelegramPostButton } from "./telegram-post-actions";

const WEEKDAYS = [
  { id: 1, name: "Понедельник" },
  { id: 2, name: "Вторник" },
  { id: 3, name: "Среда" },
  { id: 4, name: "Четверг" },
  { id: 5, name: "Пятница" },
  { id: 6, name: "Суббота" },
  { id: 7, name: "Воскресенье" },
];

const SCHEDULE_TYPES = [
  { id: "NONE", name: "Без расписания" },
  { id: "DAILY", name: "Ежедневно" },
  { id: "WEEKLY", name: "По дням недели" },
  { id: "DATES", name: "По выбранным датам" },
  { id: "INTERVAL", name: "Каждые N часов" },
];

const INTERVALS = [
  { id: 1, name: "Каждый час" },
  { id: 3, name: "Раз в 3 часа" },
  { id: 5, name: "Раз в 5 часов" },
  { id: 12, name: "Раз в 12 часов" },
];

const TIME_ZONES = [
  { id: "UTC+7", name: "Таиланд / Бангкок (UTC+7)" },
  { id: "UTC+3", name: "Москва (UTC+3)" },
  { id: "UTC+0", name: "UTC" },
];

const POST_TEMPLATE_KEYS = [
  { id: "", name: "Обычный пост" },
  { id: "EX88_DAILY_RATES", name: "Стандартный пост: курсы EX88ru" },
];

const EX88_DAILY_RATES_POST_TEXT = `Саватди кап🙏

Курсы EX88ru на сегодня ({{date}}):

RUB - THB
Оплаты/переводы: {{rubThbPaymentsRate}}
Банкомат (Без карты): {{rubThbAtmRate}}

USDT - THB
Оплаты/переводы: {{usdtThbPaymentsRate}}
Банкомат (Без карты): {{usdtThbAtmRate}}

Курсы могут изменяться в течение дня, актуальные всегда в нашем приложении @ex88ru_bot

Наши обьявления на криптобиржах HTX и BINGX на прежних позициях - ищите по нику USDBKK.

Нужны баты - пиши @usdbkk`;

type TelegramBotRecord = {
  id: string;
  title?: string;
  functionality?: string;
  channelConfigs?: Array<{ title?: string; chatId?: string }>;
};

const usePostingBots = () => {
  const { data = [], isLoading } = useGetList<TelegramBotRecord>(
    "telegram-bots",
    {
      pagination: { page: 1, perPage: 1000 },
      sort: { field: "title", order: "ASC" },
    },
  );

  const bots = useMemo(
    () =>
      data.filter((bot) =>
        ["CHANNEL_POSTING", "EXCHANGE_QR"].includes(bot.functionality || ""),
      ),
    [data],
  );

  return { bots, isLoading };
};

const BotSelectInput = () => {
  const { bots, isLoading } = usePostingBots();

  return (
    <SelectInput
      source="botId"
      label="Бот для постинга"
      choices={bots.map((bot) => ({
        id: bot.id,
        name: `${bot.title || bot.id} (${bot.channelConfigs?.length || 0} каналов)`,
      }))}
      validate={required()}
      disabled={isLoading}
      fullWidth
    />
  );
};

const ChannelSelectInput = () => {
  const botId = useWatch({ name: "botId" });
  const { bots } = usePostingBots();
  const bot = bots.find((item) => item.id === botId);
  const choices =
    bot?.channelConfigs
      ?.filter((channel) => channel.title && channel.chatId)
      .map((channel) => ({
        id: channel.chatId,
        name: `${channel.title} — ${channel.chatId}`,
      })) || [];

  return (
    <SelectInput
      source="channelChatId"
      label="Канал"
      choices={choices}
      validate={required()}
      helperText={
        botId
          ? "Канал берётся из настроек выбранного бота."
          : "Сначала выберите бота для постинга."
      }
      fullWidth
    />
  );
};

export const TelegramPostForm = ({ edit = false }: { edit?: boolean }) => (
  <SimpleForm
    toolbar={<FormToolbar showDelete={edit} />}
    defaultValues={{
      scheduleType: "NONE",
      timeZone: "UTC+7",
      isActive: true,
      weekdays: [],
      datesItems: [],
      createButtonForPost: false,
      templateKey: "",
    }}
  >
    <Box sx={{ display: "flex", justifyContent: "flex-end", width: "100%" }}>
      {edit ? <SendTelegramPostButton /> : null}
    </Box>

    <TextInput source="title" label="Название поста" validate={required()} fullWidth />
    <BotSelectInput />
    <ChannelSelectInput />
    <SelectInput
      source="templateKey"
      label="Ключ стандартного поста"
      choices={POST_TEMPLATE_KEYS}
      helperText="Для обычного поста оставьте пустым. Для стандартного поста значения будут подставлены перед отправкой."
      fullWidth
    />
    <ImageInput
      source="image"
      label="Картинка поста"
      accept={{
        "image/jpeg": [".jpg", ".jpeg"],
        "image/png": [".png"],
        "image/webp": [".webp"],
      }}
      maxSize={5 * 1024 * 1024}
      helperText="Необязательно. Если текст длиннее лимита подписи Telegram, картинка и текст уйдут двумя сообщениями."
    >
      <ImageField source="src" title="title" />
    </ImageInput>
    <TextInput
      source="text"
      label="Текст поста"
      validate={required()}
      multiline
      minRows={8}
      placeholder={EX88_DAILY_RATES_POST_TEXT}
      helperText={
        'Можно использовать HTML-разметку Telegram: <b>, <i>, <a href="...">. Для стандартного поста курсов доступны переменные: {{date}}, {{rubThbPaymentsRate}}, {{rubThbAtmRate}}, {{usdtThbPaymentsRate}}, {{usdtThbAtmRate}}.'
      }
      fullWidth
    />
    <BooleanInput
      source="createButtonForPost"
      label="Создать кнопку для поста"
      helperText="Если включено, этот пост появится кнопкой в выбранном боте в меню «Отправить посты»."
    />

    <Typography variant="h6" sx={{ mt: 2 }}>
      Расписание
    </Typography>
    <SelectInput
      source="scheduleType"
      label="Тип расписания"
      choices={SCHEDULE_TYPES}
      validate={required()}
      fullWidth
    />

    <FormDataConsumer>
      {({ formData }) => {
        const scheduleType = formData?.scheduleType || "NONE";
        if (scheduleType === "NONE") {
          return (
            <Typography color="text.secondary" sx={{ mb: 2 }}>
              Пост не будет отправляться автоматически. Его можно отправить
              вручную кнопкой.
            </Typography>
          );
        }

        return (
          <Box sx={{ display: "grid", gap: 2, width: "100%" }}>
            <SelectInput
              source="timeZone"
              label="Часовой пояс"
              choices={TIME_ZONES}
              validate={required()}
              fullWidth
            />

            {scheduleType === "INTERVAL" ? (
              <SelectInput
                source="intervalHours"
                label="Интервал"
                choices={INTERVALS}
                validate={required()}
                fullWidth
              />
            ) : (
              <TextInput
                source="timeOfDay"
                label="Время отправки"
                type="time"
                validate={required()}
                fullWidth
              />
            )}

            {scheduleType === "WEEKLY" ? (
              <SelectArrayInput
                source="weekdays"
                label="Дни недели"
                choices={WEEKDAYS}
                validate={required()}
                fullWidth
              />
            ) : null}

            {scheduleType === "DATES" ? (
              <ArrayInput source="datesItems" label="Даты отправки">
                <SimpleFormIterator inline>
                  <TextInput
                    source="date"
                    label="Дата"
                    type="date"
                    validate={required()}
                    helperText={false}
                  />
                </SimpleFormIterator>
              </ArrayInput>
            ) : null}
          </Box>
        );
      }}
    </FormDataConsumer>

    <BooleanInput source="isActive" label="Расписание активно" />
  </SimpleForm>
);
