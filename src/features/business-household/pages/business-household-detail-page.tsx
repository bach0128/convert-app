import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { ChevronLeft, Pencil } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { useNavigate, useParams } from 'react-router-dom';
import { FormSelectField } from '@/components/common/form-select-field';
import { FormTextFields } from '@/components/common/form-text-fields';
import { Loading } from '@/components/common/loading';
import { StatusBadge } from '@/components/common/status-badge';
import { Button } from '@/components/ui/button';
import { Form, FormItem, FormLabel } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  useBusinessHouseholdQuery,
  useBusinessTypeOptions,
  useTaxPaymentMethodOptions,
  useUpdateBusinessHouseholdMutation,
} from '../api/business-household.queries';
import {
  updateBusinessHouseholdSchema,
  type UpdateBusinessHouseholdFormValues,
} from '../schemas';
import type { BusinessHouseholdDto } from '../types';

const toFormValues = (
  household?: BusinessHouseholdDto
): UpdateBusinessHouseholdFormValues | undefined =>
  household && {
    name: household.name,
    owner: household.owner,
    address: household.address,
    businessType: household.businessType.id,
    taxPaymentMethod: household.taxPaymentMethod.id,
  };

function ReadOnlyField({
  label,
  value,
  className,
}: {
  label: string;
  value?: string;
  className?: string;
}) {
  return (
    <FormItem className={className}>
      <FormLabel>{label}</FormLabel>
      <Input readOnly className="bg-muted" value={value ?? ''} />
    </FormItem>
  );
}

export default function BusinessHouseholdDetailPage() {
  const { id = '' } = useParams();
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);

  const { data: household, isPending } = useBusinessHouseholdQuery(id);
  const businessTypeOptions = useBusinessTypeOptions();
  const taxPaymentMethodOptions = useTaxPaymentMethodOptions();
  const updateHousehold = useUpdateBusinessHouseholdMutation();

  const form = useForm<UpdateBusinessHouseholdFormValues>({
    resolver: zodResolver(updateBusinessHouseholdSchema),
    defaultValues: {
      name: '',
      owner: '',
      address: '',
      businessType: 0,
      taxPaymentMethod: 0,
    },
    values: toFormValues(household),
  });

  const handleCancel = () => {
    form.reset();
    setIsEditing(false);
  };

  const handleSubmit = (values: UpdateBusinessHouseholdFormValues) =>
    updateHousehold.mutate(
      { id, payload: values },
      { onSuccess: () => setIsEditing(false) }
    );

  if (isPending) return <Loading />;

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(handleSubmit)}
        className="flex flex-col gap-4"
      >
        <div className="flex items-center gap-2">
          <Button type="button" variant="outline" onClick={() => navigate(-1)}>
            <ChevronLeft /> Quay lại
          </Button>
          <Button
            type="button"
            variant={isEditing ? 'default' : 'outline'}
            onClick={() => (isEditing ? handleCancel() : setIsEditing(true))}
          >
            <Pencil /> Chỉnh sửa
          </Button>
        </div>

        <div className="flex items-center gap-4">
          <p className="font-semibold text-muted-foreground">
            Thông tin hộ kinh doanh
            <span className="text-foreground"> - {id}</span>
          </p>
          {household?.status && <StatusBadge status={household.status.name} />}
        </div>

        <div className="grid gap-4 sm:grid-cols-4">
          <ReadOnlyField
            label="Mã số thuế"
            value={household?.tax_code}
            className="sm:col-span-2"
          />
          <FormTextFields
            control={form.control}
            className="sm:col-span-2"
            readOnly={!isEditing}
            fields={[
              { name: 'name', label: 'Tên hộ kinh doanh', required: isEditing },
            ]}
          />
          <FormTextFields
            control={form.control}
            className="sm:col-span-2"
            readOnly={!isEditing}
            fields={[
              { name: 'owner', label: 'Người đại diện', required: isEditing },
            ]}
          />
          <ReadOnlyField label="Email" value={household?.email} />
          <ReadOnlyField label="Số điện thoại" value={household?.phone} />
          <FormTextFields
            control={form.control}
            className="sm:col-span-4"
            readOnly={!isEditing}
            fields={[
              {
                name: 'address',
                label: 'Địa chỉ kinh doanh',
                required: isEditing,
              },
            ]}
          />
          <FormSelectField
            control={form.control}
            name="businessType"
            label="Ngành nghề kinh doanh chính"
            required={isEditing}
            numeric
            readOnly={!isEditing}
            options={businessTypeOptions}
            placeholder="Chọn ngành nghề kinh doanh chính"
            className="sm:col-span-2"
          />
          <FormSelectField
            control={form.control}
            name="taxPaymentMethod"
            label="Hình thức nộp thuế"
            required={isEditing}
            numeric
            readOnly={!isEditing}
            options={taxPaymentMethodOptions}
            placeholder="Chọn hình thức nộp thuế"
            className="sm:col-span-2"
          />
        </div>

        {isEditing && (
          <div className="flex items-center justify-end gap-2">
            <Button type="button" variant="outline" onClick={handleCancel}>
              Hủy
            </Button>
            <Button type="submit" disabled={updateHousehold.isPending}>
              Lưu
            </Button>
          </div>
        )}
      </form>
    </Form>
  );
}
