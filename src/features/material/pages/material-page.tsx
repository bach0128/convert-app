import { useState } from 'react';
import { File, Plus } from 'lucide-react';
import { DataTable } from '@/components/common/data-table';
import { DeleteDialog } from '@/components/common/delete-dialog';
import { ListToolbar } from '@/components/common/list-toolbar';
import { Loading } from '@/components/common/loading';
import { Button } from '@/components/ui/button';
import {
  useDeleteMaterialMutation,
  useMaterialsQuery,
} from '../api/material.queries';
import { getMaterialColumns } from '../components/material-columns';
import { MaterialFormDialog } from '../components/material-form-dialog';
import type { MaterialDto } from '../types';

type DialogState =
  | { type: 'create' }
  | { type: 'edit'; material: MaterialDto }
  | { type: 'delete'; material: MaterialDto }
  | null;

export default function MaterialPage() {
  const [dialog, setDialog] = useState<DialogState>(null);
  const { data, isPending } = useMaterialsQuery();
  const deleteMaterial = useDeleteMaterialMutation();

  const closeDialog = () => setDialog(null);
  const columns = getMaterialColumns({
    onEdit: (material) => setDialog({ type: 'edit', material }),
    onDelete: (material) => setDialog({ type: 'delete', material }),
  });

  if (isPending) return <Loading />;

  return (
    <div className="flex flex-col gap-4">
      <ListToolbar
        actions={
          <>
            <Button
              variant="outline"
              onClick={() => setDialog({ type: 'create' })}
            >
              <Plus /> Thêm mới
            </Button>
            <Button variant="outline">
              <File /> Xuất file
            </Button>
          </>
        }
      />
      <DataTable columns={columns} data={data?.results ?? []} />

      <MaterialFormDialog
        open={dialog?.type === 'create' || dialog?.type === 'edit'}
        onOpenChange={(open) => !open && closeDialog()}
        material={dialog?.type === 'edit' ? dialog.material : undefined}
      />
      <DeleteDialog
        entityLabel="hàng hóa"
        itemName={dialog?.type === 'delete' ? dialog.material.name : undefined}
        isPending={deleteMaterial.isPending}
        onClose={closeDialog}
        onConfirm={() =>
          dialog?.type === 'delete' &&
          deleteMaterial.mutate(dialog.material.id, { onSuccess: closeDialog })
        }
      />
    </div>
  );
}
