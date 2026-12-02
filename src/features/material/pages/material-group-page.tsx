import { useState } from 'react';
import { DataTable } from '@/components/common/data-table';
import { ListToolbar } from '@/components/common/list-toolbar';
import { Loading } from '@/components/common/loading';
import { useMaterialGroupsQuery } from '../api/material.queries';
import { getMaterialGroupColumns } from '../components/material-group-columns';
import { MaterialGroupDetailDialog } from '../components/material-group-detail-dialog';
import type { MaterialGroupDto } from '../types';

export default function MaterialGroupPage() {
  const [viewing, setViewing] = useState<MaterialGroupDto>();
  const { data, isPending } = useMaterialGroupsQuery();
  const columns = getMaterialGroupColumns({ onView: setViewing });

  if (isPending) return <Loading />;

  return (
    <div className="flex flex-col gap-4">
      <ListToolbar />
      <DataTable columns={columns} data={data?.results ?? []} />
      <MaterialGroupDetailDialog
        group={viewing}
        onClose={() => setViewing(undefined)}
      />
    </div>
  );
}
