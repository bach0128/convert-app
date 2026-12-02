import { ConfirmDialog } from '@/components/common/confirm-dialog';

type DeleteDialogProps = {
  /** e.g. "hàng hóa", "đơn vị tính" */
  entityLabel: string;
  /** Name of the record to delete; the dialog is open while it is set. */
  itemName?: string;
  onClose: () => void;
  onConfirm: () => void;
  isPending?: boolean;
};

export function DeleteDialog({
  entityLabel,
  itemName,
  onClose,
  onConfirm,
  isPending,
}: DeleteDialogProps) {
  return (
    <ConfirmDialog
      open={itemName !== undefined}
      onOpenChange={(open) => !open && onClose()}
      title={`Xóa ${entityLabel}`}
      confirmText="Xóa"
      variant="destructive"
      className="lg:min-w-[480px]"
      isSubmitting={isPending}
      handleSubmit={onConfirm}
      content={
        <p>
          Bạn có chắc chắn muốn xóa {entityLabel} <strong>{itemName}</strong>?
        </p>
      }
    />
  );
}
