// TEMPORARY: used by pages that still rely on Formik.
// Deleted once every form is migrated to react-hook-form (Phase 4.8).
import type { ZodType } from 'zod';
import type { FormikErrors, FormikValues } from 'formik';

export function zodToFormikValidate<T extends FormikValues>(
  schema: ZodType<T>,
  getSubmitCount: () => number
) {
  return (values: unknown): FormikErrors<T> => {
    if (getSubmitCount() === 0) return {};

    const result = schema.safeParse(values);
    if (result.success) return {};

    const errors: Record<string, string> = {};
    for (const issue of result.error.issues) {
      const path = issue.path[0];
      if (typeof path === 'string') errors[path] = issue.message;
    }
    return errors as FormikErrors<T>;
  };
}
