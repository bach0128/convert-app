import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { FormDialog } from '@/components/common/form-dialog';
import { FormSelectField } from '@/components/common/form-select-field';
import { FormTextFields } from '@/components/common/form-text-fields';
import { Form, FormItem, FormLabel } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { STATUS_OPTIONS } from '@/constants/status';
import {
  useCreateMaterialMutation,
  useMaterialGroupOptions,
  useMaterialUnitOptions,
  useUpdateMaterialMutation,
} from '../api/material.queries';
import { materialSchema, type MaterialFormValues } from '../schemas';
import type { MaterialDto } from '../types';

const FORM_ID = 'material-form';

const EMPTY_VALUES: MaterialFormValues = {
  name: '',
  unitId: '',
  groupId: '',
  price: '',
  description: '',
  statusId: 1,
};

const toFormValues = (material: MaterialDto): MaterialFormValues => ({
  name: material.name,
  unitId: material.unit.id,
  groupId: material.group.id,
  price: material.price,
  description: material.description ?? '',
  statusId: material.status.id,
});

type MaterialFormDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Edit this material; omit to create a new one. */
  material?: MaterialDto;
};

export function MaterialFormDialog({
  open,
  onOpenChange,
  material,
}: MaterialFormDialogProps) {
  const isEdit = !!material;
  const unitOptions = useMaterialUnitOptions();
  const groupOptions = useMaterialGroupOptions();
  const createMaterial = useCreateMaterialMutation();
  const updateMaterial = useUpdateMaterialMutation();

  const form = useForm<MaterialFormValues>({
    resolver: zodResolver(materialSchema),
    defaultValues: EMPTY_VALUES,
    values: material ? toFormValues(material) : EMPTY_VALUES,
  });

  const close = () => {
    form.reset();
    onOpenChange(false);
  };

  const handleSubmit = ({ statusId, ...values }: MaterialFormValues) => {
    if (material) {
      updateMaterial.mutate(
        { id: material.id, payload: { ...values, statusId } },
        { onSuccess: close }
      );
    } else {
      createMaterial.mutate(values, { onSuccess: close });
    }
  };

  return (
    <FormDialog
      open={open}
      onOpenChange={(next) => (next ? onOpenChange(true) : close())}
      title={
        isEdit ? 'Thông tin hàng hóa và dịch vụ' : 'Tạo mới hàng hóa và dịch vụ'
      }
      formId={FORM_ID}
      submitText={isEdit ? 'Lưu' : 'Tạo mới'}
      isPending={createMaterial.isPending || updateMaterial.isPending}
      className="lg:min-w-[1000px]"
    >
      <Form {...form}>
        <form
          id={FORM_ID}
          onSubmit={form.handleSubmit(handleSubmit)}
          className="grid gap-4 sm:grid-cols-2"
        >
          {material && (
            <FormItem>
              <FormLabel>Mã</FormLabel>
              <Input readOnly value={material.id} className="bg-muted" />
            </FormItem>
          )}
          <FormTextFields
            control={form.control}
            fields={[{ name: 'name', label: 'Tên HHDV', required: true }]}
          />
          <FormSelectField
            control={form.control}
            name="groupId"
            label="Nhóm HHDV"
            required
            options={groupOptions}
            placeholder="Chọn nhóm hàng hóa và dịch vụ"
          />
          <FormSelectField
            control={form.control}
            name="unitId"
            label="ĐVT"
            required
            options={unitOptions}
            placeholder="Chọn đơn vị tính"
          />
          <FormTextFields
            control={form.control}
            fields={[{ name: 'price', label: 'Giá bán ra', required: true }]}
          />
          {material && (
            <FormSelectField
              control={form.control}
              name="statusId"
              label="Trạng thái sử dụng"
              required
              numeric
              options={STATUS_OPTIONS}
            />
          )}
          <FormTextFields
            control={form.control}
            className="sm:col-span-2"
            fields={[
              {
                name: 'description',
                label: 'Mô tả',
                placeholder: 'Nhập mô tả',
              },
            ]}
          />
        </form>
      </Form>
    </FormDialog>
  );
}
