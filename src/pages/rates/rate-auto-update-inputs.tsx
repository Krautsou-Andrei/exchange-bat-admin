import { FormDataConsumer, NumberInput, SelectInput, TextInput } from "react-admin";

const TIME_RE = /^([01]?\d|2[0-3]):[0-5]\d$/;

// Время обязательно только для режима «Раз в день».
const validateDailyTime = (value: unknown, allValues: Record<string, unknown>) => {
  if (allValues?.autoUpdateMode !== "DAILY") return undefined;
  return typeof value === "string" && TIME_RE.test(value.trim())
    ? undefined
    : "Укажите время в формате ЧЧ:ММ";
};

const validateMaxRate = (value: unknown) =>
  value === null || value === undefined || value === "" || Number(value) > 0
    ? undefined
    : "Максимальный курс должен быть больше 0";

// Автообновление курса пары: режим, время (для «Раз в день») и максимальный курс.
export const RateAutoUpdateInputs = () => (
  <>
    <SelectInput
      source="autoUpdateMode"
      label="Автообновление курса"
      choices={[
        { id: "AUTO", name: "Автоматически" },
        { id: "MANUAL", name: "Только вручную" },
        { id: "DAILY", name: "Раз в день" },
      ]}
      helperText="«Только вручную» — автоматический пересчёт эту пару не меняет."
      fullWidth
    />
    <FormDataConsumer>
      {({ formData }) =>
        formData?.autoUpdateMode === "DAILY" ? (
          <TextInput
            source="autoUpdateTime"
            label="Время обновления (Бангкок, UTC+7)"
            placeholder="09:00"
            validate={validateDailyTime}
            helperText="Курс пересчитается один раз в день в это время."
            fullWidth
          />
        ) : null
      }
    </FormDataConsumer>
    <NumberInput
      source="maxRate"
      label="Максимальный курс"
      helperText="Сколько одной валюты за единицу другой (число ≥ 1). При автообновлении курс любого диапазона не станет выше. Пусто — без ограничения."
      validate={validateMaxRate}
      min={0}
      fullWidth
    />
  </>
);
