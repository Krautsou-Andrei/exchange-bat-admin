import {
  BooleanInput,
  FormDataConsumer,
  NumberInput,
  ReferenceInput,
  SelectInput,
  SimpleForm,
  TextInput,
  required,
} from "react-admin";

import { FormToolbar } from "@/shared/ui/form-toolbar";

const roleChoices = [
  { id: "MANAGER", name: "Менеджер" },
  { id: "SELLER", name: "Продавец" },
];

export const QrBotStaffForm = ({ edit = false }: { edit?: boolean }) => (
  <SimpleForm
    toolbar={<FormToolbar showDelete={edit} />}
    defaultValues={{ role: "MANAGER", minRatePercent: 0, hasAccess: true }}
  >
    <ReferenceInput
      source="botId"
      reference="telegram-bots"
      label="QR бот"
      perPage={1000}
    >
      <SelectInput optionText="title" validate={required()} fullWidth />
    </ReferenceInput>
    <SelectInput
      source="role"
      label="Роль в QR-боте"
      choices={roleChoices}
      validate={required()}
      fullWidth
    />
    <TextInput
      source="telegramId"
      label="Telegram ID"
      helperText="Пользователь должен сначала нажать /start в этом боте."
      validate={required()}
      fullWidth
    />
    <TextInput
      source="notificationChatId"
      label="Личный канал менеджера"
      helperText="Chat ID канала/чата, куда отправлять QR и статусы его обменов. Для продавца можно оставить пустым."
      fullWidth
    />
    <TextInput source="username" label="Username" fullWidth />
    <TextInput source="name" label="Имя/комментарий" fullWidth />
    <NumberInput
      source="minRatePercent"
      label="Минимальный процент от курса"
      helperText="Для менеджера — минус от курса админки. Для продавца — минус от курса менеджера."
      min={0}
      max={100}
      fullWidth
    />
    <ReferenceInput
      source="createdByAdminId"
      reference="admin"
      label="Админ-владелец менеджера"
      perPage={1000}
    >
      <SelectInput
        optionText={(record) =>
          `${record.telegramId || "без Telegram ID"} — ${record.username}`
        }
        emptyText="Не выбран"
        fullWidth
      />
    </ReferenceInput>
    <FormDataConsumer>
      {({ formData }) =>
        formData?.role === "SELLER" ? (
          <ReferenceInput
            source="parentStaffId"
            reference="qr-bot-staff"
            label="Менеджер для продавца"
            perPage={1000}
            filter={{ role: "MANAGER", botId: formData?.botId }}
          >
            <SelectInput
              optionText={(record) =>
                `${record.telegramId || ""} ${record.username ? `@${record.username}` : ""}`
              }
              emptyText="Не выбран"
              emptyValue={null}
              helperText="Parent staff — менеджер, к которому относится продавец. Его канал используется как запасной, если у продавца свой канал не задан."
              fullWidth
            />
          </ReferenceInput>
        ) : null
      }
    </FormDataConsumer>
    <BooleanInput source="hasAccess" label="Доступ к боту включён" />
  </SimpleForm>
);
