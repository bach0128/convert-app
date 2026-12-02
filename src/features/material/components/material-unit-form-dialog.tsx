import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { FormDialog } from '@/components/common/form-dialog';
import { FormSelectField } from '@/components/common/form-select-field';
import { FormTextFields } from '@/components/common/form-text-fields';
import { Form, FormItem, FormLabel } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { STATUS_OPTIONS } from '@/constants/status';
import { formatDate } from '@/lib/format';
import {
  useCreateMaterialUnitMutation,
  useUpdateMaterialUnitMutation,
} from '../api/material.queries';
import { materialUnitSchema, type MaterialUnitFormValues } from '../schemas';
import type { MaterialUnitDto } from '../types';

const FORM_ID = 'material-unit-form';
const EMPTY_VALUES: MaterialUnitFormValues = { name: '', statusId: 1 };

type MaterialUnitFormDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Edit this unit; omit to create a new one. */
  unit?: MaterialUnitDto;
};

export function MaterialUnitFormDialog({
  open,
  onOpenChange,
  unit,
}: MaterialUnitFormDialogProps) {
  const createUnit = useCreateMaterialUnitMutation();
  const updateUnit = useUpdateMaterialUnitMutation();

  const form = useForm<MaterialUnitFormValues>({
    resolver: zodResolver(materialUnitSchema),
    defaultValues: EMPTY_VALUES,
    values: unit ? { name: unit.name, statusId: unit.status.id } : EMPTY_VALUES,
  });

  const close = () => {
    form.reset();
    onOpenChange(false);
  };

  const handleSubmit = (values: MaterialUnitFormValues) => {
    if (unit) {
      updateUnit.mutate({ id: unit.id, payload: values }, { onSuccess: close });
    } else {
      createUnit.mutate({ name: values.name }, { onSuccess: close });
    }
  };

  return (
    <FormDialog
      open={open}
      onOpenChange={(next) => (next ? onOpenChange(true) : close())}
      title={unit ? 'Chỉnh sửa thông tin đơn vị tính' : 'Tạo đơn vị tính'}
      formId={FORM_ID}
      submitText={unit ? 'Lưu' : 'Tạo mới'}
      isPending={createUnit.isPending || updateUnit.isPending}
    >
      <Form {...form}>
        <form
          id={FORM_ID}
          onSubmit={form.handleSubmit(handleSubmit)}
          className="grid gap-4 sm:grid-cols-2"
        >
          {unit && (
            <>
              <FormItem>
                <FormLabel>Ngày khởi tạo</FormLabel>
                <Input
                  readOnly
                  className="bg-muted"
                  value={formatDate(unit.createdAt)}
                />
              </FormItem>
              <FormItem>
                <FormLabel>Mã đơn vị tính</FormLabel>
                <Input readOnly className="bg-muted" value={unit.id} />
              </FormItem>
              <FormSelectField
                control={form.control}
                name="statusId"
                label="Trạng thái sử dụng"
                required
                numeric
                options={STATUS_OPTIONS}
              />
            </>
          )}
          <FormTextFields
            control={form.control}
            className={unit ? undefined : 'sm:col-span-2'}
            fields={[
              { name: 'name', label: 'Tên đơn vị tính', required: true },
            ]}
          />
        </form>
      </Form>
    </FormDialog>
  );
}
