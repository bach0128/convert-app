import { useState } from 'react';
import { Plus } from 'lucide-react';
import { DataTable } from '@/components/common/data-table';
import { DeleteDialog } from '@/components/common/delete-dialog';
import { ListToolbar } from '@/components/common/list-toolbar';
import { Loading } from '@/components/common/loading';
import { Button } from '@/components/ui/button';
import {
  useDeleteMaterialUnitMutation,
  useMaterialUnitsQuery,
} from '../api/material.queries';
import { getMaterialUnitColumns } from '../components/material-unit-columns';
import { MaterialUnitFormDialog } from '../components/material-unit-form-dialog';
import type { MaterialUnitDto } from '../types';

type DialogState =
  | { type: 'create' }
  | { type: 'edit'; unit: MaterialUnitDto }
  | { type: 'delete'; unit: MaterialUnitDto }
  | null;

export default function MaterialUnitPage() {
  const [dialog, setDialog] = useState<DialogState>(null);
  const { data, isPending } = useMaterialUnitsQuery();
  const deleteUnit = useDeleteMaterialUnitMutation();

  const closeDialog = () => setDialog(null);
  const columns = getMaterialUnitColumns({
    onEdit: (unit) => setDialog({ type: 'edit', unit }),
    onDelete: (unit) => setDialog({ type: 'delete', unit }),
  });

  if (isPending) return <Loading />;

  return (
    <div className="flex flex-col gap-4">
      <ListToolbar
        actions={
          <Button
            variant="outline"
            onClick={() => setDialog({ type: 'create' })}
          >
            <Plus /> Thêm mới
          </Button>
        }
      />
      <DataTable columns={columns} data={data?.results ?? []} />

      <MaterialUnitFormDialog
        open={dialog?.type === 'create' || dialog?.type === 'edit'}
        onOpenChange={(open) => !open && closeDialog()}
        unit={dialog?.type === 'edit' ? dialog.unit : undefined}
      />
      <DeleteDialog
        entityLabel="đơn vị tính"
        itemName={dialog?.type === 'delete' ? dialog.unit.name : undefined}
        isPending={deleteUnit.isPending}
        onClose={closeDialog}
        onConfirm={() =>
          dialog?.type === 'delete' &&
          deleteUnit.mutate(dialog.unit.id, { onSuccess: closeDialog })
        }
      />
    </div>
  );
}
