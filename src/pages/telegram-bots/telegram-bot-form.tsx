import { Typography } from "@mui/material";
import {
  ArrayInput,
  AutocompleteArrayInput,
  AutocompleteInput,
  BooleanInput,
  FormDataConsumer,
  ReferenceArrayInput,
  ReferenceInput,
  SelectInput,
  SimpleForm,
  SimpleFormIterator,
  TextInput,
  required,
} from "react-admin";

import { FormToolbar } from "@/shared/ui/form-toolbar";

export const TelegramBotForm = ({ edit = false }: { edit?: boolean }) => (
  <SimpleForm
    toolbar={<FormToolbar showDelete={edit} />}
    defaultValues={{ isActive: true, functionality: "EXCHANGE_QR" }}
  >
    <SelectInput
      source="functionality"
      label="Функционал бота"
      choices={[
        { id: "EXCHANGE_QR", name: "Создание QR для обмена" },
        { id: "OFFLINE_CASH", name: "Офлайн-касса" },
        { id: "EXCHANGE_BALANCES", name: "Проверка балансов бирж" },
        { id: "P2P_OPEN_ORDERS", name: "Мониторинг P2P-ордеров" },
        { id: "THAI_NAMES", name: "Генератор тайских имён" },
        { id: "CHANNEL_POSTING", name: "Постинг в каналы" },
      ]}
      validate={required()}
      fullWidth
    />
    <ReferenceArrayInput
      source="allowedAdminIds"
      reference="bot-access-admins"
      label="Админы и операторы с доступом"
      perPage={1000}
    >
      <AutocompleteArrayInput
        optionText={(record) =>
          `${record.telegramId || "без Telegram ID"} — ${record.username} (${record.role})`
        }
        helperText="Супер-админ имеет доступ всегда. Остальных сотрудников нужно назначить явно."
        fullWidth
      />
    </ReferenceArrayInput>
    <TextInput
      source="title"
      label="TITLE_APP"
      validate={required()}
      fullWidth
    />
    <TextInput
      source="botToken"
      label="BOT_TOKEN"
      type="password"
      validate={edit ? undefined : required()}
      helperText={
        edit ? "Оставьте пустым, чтобы сохранить текущий токен" : undefined
      }
      fullWidth
    />
    <TextInput
      source="botUsername"
      label="BOT_USERNAME"
      validate={required()}
      fullWidth
    />
    <FormDataConsumer>
      {({ formData }) =>
        formData?.functionality !== "OFFLINE_CASH" ? (
          <TextInput
            source="adminChatId"
            label="Чат администраторов"
            helperText="Для QR-бота это супергруппа с включёнными темами. Для офлайн-кассы канал документов настраивается отдельно."
            fullWidth
          />
        ) : null
      }
    </FormDataConsumer>
    <FormDataConsumer>
      {({ formData }) =>
        formData?.functionality === "EXCHANGE_QR" ? (
          <ReferenceInput
            source="multiflowKycUserId"
            reference="users"
            label="Пользователь Didit для MultiFlow и 2can (QR-бот)"
            perPage={25}
          >
            <AutocompleteInput
              optionText={(record) =>
                [
                  record.username ? `@${record.username}` : undefined,
                  record.firstName,
                  record.lastName,
                  record.telegramId,
                ]
                  .filter(Boolean)
                  .join(" — ") || record.id
              }
              filterToQuery={(searchText) => ({ search: searchText })}
              debounce={300}
              helperText="Обязателен, когда для администратора выбран MultiFlow или 2can. Это User ID с успешно пройденным Didit KYC, а не админ или сотрудник, который создаёт ордер."
              fullWidth
            />
          </ReferenceInput>
        ) : null
      }
    </FormDataConsumer>
    <FormDataConsumer>
      {({ formData }) =>
        formData?.functionality === "OFFLINE_CASH" ? (
          <TextInput
            source="diditWorkflowId"
            label="Didit OCR workflow ID"
            helperText="Workflow с включённой ID Verification (OCR) для этого офлайн-бота. Общие API key и webhook secret Didit берутся из основных настроек."
            fullWidth
          />
        ) : null
      }
    </FormDataConsumer>
    <FormDataConsumer>
      {({ formData }) =>
        formData?.functionality !== "OFFLINE_CASH" ? (
          <>
            <TextInput
              source="appUrl"
              label="Адрес приложения"
              helperText="Ссылка на mini app. Для офлайн-кассы не используется."
              fullWidth
            />
            <TextInput
              source="telegramChannelApp"
              label="Публичный Telegram-канал"
              helperText="Ссылка на публичный канал, выводимая в сообщениях обычного бота."
              fullWidth
            />
          </>
        ) : null
      }
    </FormDataConsumer>
    <FormDataConsumer>
      {({ formData }) =>
        ["EXCHANGE_QR", "CHANNEL_POSTING"].includes(
          formData?.functionality || "EXCHANGE_QR",
        ) ? (
          <>
            <Typography variant="h6" sx={{ mt: 2, width: "100%" }}>
              Каналы для постинга
            </Typography>
            <ArrayInput
              source="channelConfigs"
              label="Каналы для постинга"
              helperText="Добавьте каналы, где этот бот является администратором. Эти каналы будут доступны в постах и кнопке «Отправить посты»."
            >
              <SimpleFormIterator inline>
                <TextInput
                  source="title"
                  label="Название канала"
                  helperText={false}
                  validate={required()}
                />
                <TextInput
                  source="chatId"
                  label="Chat ID, @username или ссылка"
                  helperText="Например: 3778325017, -1003778325017, @poster_ex или t.me/poster_ex"
                  validate={required()}
                />
              </SimpleFormIterator>
            </ArrayInput>
          </>
        ) : null
      }
    </FormDataConsumer>
    <FormDataConsumer>
      {({ formData }) =>
        formData?.functionality === "P2P_OPEN_ORDERS" ? (
          <>
            <Typography variant="h6" sx={{ mt: 2, width: "100%" }}>
              P2P-ордера
            </Typography>
            <ReferenceArrayInput
              source="p2pExchangeAccountIds"
              reference="exchange-api-accounts"
              label="Биржевые аккаунты для проверки P2P"
              perPage={1000}
              filter={{ isActive: true, p2pBotEnabled: true }}
            >
              <AutocompleteArrayInput
                optionText={(record) =>
                  `${record.title || record.id} — ${record.exchangeId}`
                }
                helperText="Выберите один или несколько API-аккаунтов бирж. Bybit, HTX, Binance и Bitget имеют endpoint по умолчанию; для остальных укажите P2P endpoint/path в настройках API-аккаунта."
                fullWidth
              />
            </ReferenceArrayInput>
            <TextInput
              source="p2pPollingIntervalMinutes"
              label="Интервал проверки по умолчанию, минут"
              type="number"
              helperText="Используется как значение по умолчанию для новых персональных настроек."
              fullWidth
            />
            <TextInput
              source="p2pOrderTtlMinutes"
              label="Таймер окончания ордера по умолчанию, минут"
              type="number"
              helperText="Используется как значение по умолчанию для новых персональных настроек."
              fullWidth
            />
            <ArrayInput
              source="p2pNotificationSettings"
              label="Персональные настройки оповещений"
              helperText="Для каждого админа можно отдельно включить оповещения, указать чат, интервал проверки и таймер окончания ордера."
            >
              <SimpleFormIterator inline>
                <TextInput
                  source="telegramId"
                  label="Telegram ID админа"
                  helperText={false}
                  validate={required()}
                />
                <TextInput
                  source="chatId"
                  label="Chat ID для уведомлений"
                  helperText="Обычно совпадает с Telegram ID для личного чата."
                  validate={required()}
                />
                <BooleanInput source="pollingEnabled" label="Включено" />
                <TextInput
                  source="pollingIntervalMinutes"
                  label="Интервал, мин"
                  type="number"
                  helperText={false}
                />
                <TextInput
                  source="orderTtlMinutes"
                  label="TTL ордера, мин"
                  type="number"
                  helperText={false}
                />
              </SimpleFormIterator>
            </ArrayInput>
          </>
        ) : null
      }
    </FormDataConsumer>
    <BooleanInput source="isActive" label="Бот активен" />
  </SimpleForm>
);
