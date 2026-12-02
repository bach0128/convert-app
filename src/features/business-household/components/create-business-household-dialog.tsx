import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { FormDialog } from '@/components/common/form-dialog';
import { FormSelectField } from '@/components/common/form-select-field';
import { FormTextFields } from '@/components/common/form-text-fields';
import { Form } from '@/components/ui/form';
import {
  useBusinessTypeOptions,
  useCreateBusinessHouseholdMutation,
  useTaxPaymentMethodOptions,
} from '../api/business-household.queries';
import {
  createBusinessHouseholdSchema,
  type CreateBusinessHouseholdFormValues,
} from '../schemas';

const FORM_ID = 'create-business-household-form';

const DEFAULT_VALUES: CreateBusinessHouseholdFormValues = {
  tax_code: '',
  name: '',
  owner: '',
  email: '',
  phone: '',
  address: '',
  businessType: 0,
  taxPaymentMethod: 0,
};

type CreateBusinessHouseholdDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function CreateBusinessHouseholdDialog({
  open,
  onOpenChange,
}: CreateBusinessHouseholdDialogProps) {
  const businessTypeOptions = useBusinessTypeOptions();
  const taxPaymentMethodOptions = useTaxPaymentMethodOptions();
  const createHousehold = useCreateBusinessHouseholdMutation();

  const form = useForm<CreateBusinessHouseholdFormValues>({
    resolver: zodResolver(createBusinessHouseholdSchema),
    defaultValues: DEFAULT_VALUES,
  });

  const close = () => {
    form.reset();
    onOpenChange(false);
  };

  return (
    <FormDialog
      open={open}
      onOpenChange={(next) => (next ? onOpenChange(true) : close())}
      title="Tạo hộ kinh doanh mới"
      formId={FORM_ID}
      submitText="Tạo mới"
      isPending={createHousehold.isPending}
    >
      <Form {...form}>
        <form
          id={FORM_ID}
          onSubmit={form.handleSubmit((values) =>
            createHousehold.mutate(values, { onSuccess: close })
          )}
          className="grid gap-4 sm:grid-cols-4"
        >
          <FormTextFields
            control={form.control}
            className="sm:col-span-4 sm:grid-cols-2"
            fields={[
              { name: 'tax_code', label: 'Mã số thuế', required: true },
              { name: 'name', label: 'Tên hộ kinh doanh', required: true },
            ]}
          />
          <FormTextFields
            control={form.control}
            className="sm:col-span-2"
            fields={[
              { name: 'owner', label: 'Người đại diện', required: true },
            ]}
          />
          <FormTextFields
            control={form.control}
            fields={[{ name: 'email', label: 'Email', required: true }]}
          />
          <FormTextFields
            control={form.control}
            fields={[{ name: 'phone', label: 'Số điện thoại', required: true }]}
          />
          <FormTextFields
            control={form.control}
            className="sm:col-span-4"
            fields={[
              { name: 'address', label: 'Địa chỉ kinh doanh', required: true },
            ]}
          />
          <FormSelectField
            control={form.control}
            name="businessType"
            label="Ngành nghề kinh doanh chính"
            required
            numeric
            options={businessTypeOptions}
            placeholder="Chọn ngành nghề kinh doanh chính"
            className="sm:col-span-2"
          />
          <FormSelectField
            control={form.control}
            name="taxPaymentMethod"
            label="Hình thức nộp thuế"
            required
            numeric
            options={taxPaymentMethodOptions}
            placeholder="Chọn hình thức nộp thuế"
            className="sm:col-span-2"
          />
        </form>
      </Form>
    </FormDialog>
  );
}
