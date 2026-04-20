import { z, type ZodObject, type ZodRawShape } from "zod";

type FieldErrors<T> = Partial<Record<keyof T, string[]>>

function keys<T extends object>(obj: T) {
  return Object.keys(obj) as (keyof T)[]
}

export function zodValidator<TSchema extends ZodObject<ZodRawShape>>(schema: TSchema) {
  type TValues = z.infer<TSchema>

  return ({ value }: { value: TValues }) => {
    const result = schema.safeParse(value)

    if (result.success) return undefined

    const { fieldErrors } = z.flattenError(result.error)

    const normalized: FieldErrors<TValues> = {}

    for (const key of keys(value)) {
      const errors = fieldErrors[key as string]
      normalized[key] = errors ? [...errors] : []
    }

    return { fields: normalized }
  };
}