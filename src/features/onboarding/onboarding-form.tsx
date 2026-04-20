import { useForm } from "@tanstack/react-form";
import { onboardingSchema, type OnBoardingFormValues } from "./onboarding-schema";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { zodValidator } from "@/utils/validators/zodValidator";
import { Field, FieldError, FieldGroup, FieldLabel, FieldSet } from "@/components/ui/field";

function OnboardingForm() {
  const form = useForm({
    defaultValues: {
      fullName: "",
      email: "",
      password: "",
      teamSize: "Solo" as "Solo" | "Small" | "Medium" | "Large",
      acceptedTerms: false as boolean,
    } satisfies OnBoardingFormValues,

    validators: {
      onChange: zodValidator(onboardingSchema),
      onSubmit: zodValidator(onboardingSchema),
    },

    onSubmit: async ({ value }) => {
      console.log(value)
    },
  });
  
  return (
    <form autoComplete="off" noValidate onSubmit={(e) => {
        e.preventDefault()
        form.handleSubmit()
      }}
      className="w-full max-w-xl mx-auto space-y-6"
    >
      <FieldSet className="w-full max-w-xl">
        <FieldGroup>
          <form.Field name="fullName">
            {(field) => {
              const showError = (field.state.meta.isTouched || form.state.isSubmitted) && !!field.state.meta.errors?.length;
              return (
                <Field data-invalid={showError}>
                  <FieldLabel htmlFor="fullName">Full name</FieldLabel>

                  <Input
                    id="fullName"
                    aria-invalid={showError}
                    autoComplete="off"
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(e) =>
                      field.handleChange(e.target.value)
                    }
                    aria-describedby={showError ? "fullName-error": undefined}
                  />

                  <FieldError id="fullName-error" role="alert" style={{ display: showError ? "block" : "none" }}>
                    {field.state.meta.errors[0]}
                  </FieldError>
                </Field>
              )
            }}
          </form.Field>

          <form.Field name="email">
            {(field) => {
              const showError = (field.state.meta.isTouched || form.state.isSubmitted) && !!field.state.meta.errors?.length;

              return (
                <Field data-invalid={showError}>
                  <FieldLabel>Email</FieldLabel>

                  <Input
                    type="email"
                    aria-invalid={showError}
                    autoComplete="off"
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(e) =>
                      field.handleChange(e.target.value)
                    }
                    aria-describedby={showError ? "email-error": undefined}
                  />

                  <FieldError id="email-error" role="alert" style={{ display: showError ? "block" : "none" }}>
                    {field.state.meta.errors[0]}
                  </FieldError>
                </Field>
              )
            }}
          </form.Field>

          <form.Field name="password">
            {(field) => {
              const showError = (field.state.meta.isTouched || form.state.isSubmitted) && !!field.state.meta.errors?.length;

              return (
                <Field data-invalid={showError}>
                  <FieldLabel>Password</FieldLabel>

                  <Input
                    type="password"
                    aria-invalid={showError}
                    autoComplete="new-password"
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(e) =>
                      field.handleChange(e.target.value)
                    }
                    aria-describedby={showError ? "password-error": undefined}
                  />

                  <FieldError id="password-error" role="alert" style={{ display: showError ? "block" : "none" }}>
                    {field.state.meta.errors[0]}
                  </FieldError>
                </Field>
              );
            }}
          </form.Field>

          <form.Field name="teamSize">
            {(field) => {
              const showError = (field.state.meta.isTouched || form.state.isSubmitted) && !!field.state.meta.errors?.length;

              return (
                <Field data-invalid={showError}>
                  <FieldLabel>Team size</FieldLabel>

                  <div className="flex gap-2 flex-wrap">
                    {(["Solo", "Small", "Medium", "Large"] as const).map(
                      (size) => (
                        <button
                          key={size}
                          type="button"
                          aria-describedby={showError ? "teamSize-error": undefined}
                          onClick={() => field.handleChange(size)}
                          className={`px-3 py-1 border rounded-md text-sm ${field.state.value === size ? "bg-black text-white" : ""}`}>
                          {size}
                        </button>
                      )
                    )}
                  </div>

                  <FieldError id="teamSize-error" role="alert" style={{ display: showError ? "block" : "none" }}>
                    {field.state.meta.errors[0]}
                  </FieldError>
                </Field>
              )
            }}
          </form.Field>

          <form.Field name="acceptedTerms">
            {(field) => {
              const showError = (field.state.meta.isTouched || form.state.isSubmitted) && !!field.state.meta.errors?.length;

              return (
                <Field data-invalid={showError}>
                  <div className="flex items-center gap-2">
                    <Checkbox
                      aria-invalid={showError}
                      checked={field.state.value}
                      onCheckedChange={(v) =>
                        field.handleChange(v === true)
                      }
                      aria-describedby={showError ? "acceptedTerms-error": undefined}
                    />
                    <FieldLabel>I accept the terms</FieldLabel>
                  </div>

                  <FieldError id="acceptedTerms-label" role="alert" style={{ display: showError ? "block" : "none" }}>
                    {field.state.meta.errors[0]}
                  </FieldError>
                </Field>
              )
            }}
          </form.Field>
        </FieldGroup>
      </FieldSet>

      <Button type="reset" onClick={(e) => { 
          e.preventDefault()
          form.reset()
      }}>
        Reset
      </Button>
          
      <form.Subscribe selector={(state) => state.fieldMeta}>
        {(fieldMeta) => {
          const hasErrors = Object.values(fieldMeta).some((f) => (f.errors?.length ?? 0) > 0)
          const hasTouched = Object.values(fieldMeta).some((f) => f.isTouched)

          return (
            <Button disabled={hasErrors || !hasTouched} type="submit" className="w-full max-w-md">
              Create account
            </Button>
          )
        }}
      </form.Subscribe>
    </form>
  )
}


export default OnboardingForm;