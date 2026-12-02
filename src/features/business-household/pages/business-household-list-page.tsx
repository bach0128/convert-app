import { useState } from 'react';
import { ChevronLeft, Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { DataTable } from '@/components/common/data-table';
import { ListToolbar } from '@/components/common/list-toolbar';
import { Loading } from '@/components/common/loading';
import { Button } from '@/components/ui/button';
import {
  useBusinessHouseholdsQuery,
  useBusinessTypeOptions,
  useIndustryGroupOptions,
} from '../api/business-household.queries';
import { businessHouseholdColumns } from '../components/business-household-columns';
import { CreateBusinessHouseholdDialog } from '../components/create-business-household-dialog';
import { FilterSelect } from '../components/filter-select';

export default function BusinessHouseholdListPage() {
  const navigate = useNavigate();
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [industryGroupId, setIndustryGroupId] = useState<string>();
  const [businessTypeId, setBusinessTypeId] = useState<string>();

  const { data, isPending } = useBusinessHouseholdsQuery();
  const industryGroupOptions = useIndustryGroupOptions();
  const businessTypeOptions = useBusinessTypeOptions();

  const households = (data?.results ?? []).filter(
    (item) =>
      (!industryGroupId || String(item.industryGroup.id) === industryGroupId) &&
      (!businessTypeId || String(item.businessType.id) === businessTypeId)
  );

  if (isPending) return <Loading />;

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-2">
        <Button variant="outline" onClick={() => navigate(-1)}>
          <ChevronLeft /> Quay lại
        </Button>
        <Button variant="outline" onClick={() => setIsCreateOpen(true)}>
          <Plus /> Thêm HKD
        </Button>
      </div>

      <ListToolbar
        filters={
          <>
            <FilterSelect
              label="Phân nhóm HKD"
              placeholder="Chọn phân nhóm hộ kinh doanh"
              options={industryGroupOptions}
              value={industryGroupId}
              onChange={setIndustryGroupId}
            />
            <FilterSelect
              label="Ngành nghề chính"
              placeholder="Chọn ngành nghề kinh doanh chính"
              options={businessTypeOptions}
              value={businessTypeId}
              onChange={setBusinessTypeId}
            />
          </>
        }
        actions={
          <Button variant="outline" size="sm">
            Xuất file
          </Button>
        }
      />

      <DataTable columns={businessHouseholdColumns} data={households} />

      <CreateBusinessHouseholdDialog
        open={isCreateOpen}
        onOpenChange={setIsCreateOpen}
      />
    </div>
  );
}
