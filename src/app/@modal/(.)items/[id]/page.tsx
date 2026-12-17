import FullItemImageView from "~/components/full-item-page";
import { Modal } from "./modal";

export default async function ItemModal({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id: itemId } = await params;
  const intItemId = Number(itemId);
  if (Number.isNaN(intItemId)) throw new Error("Invalid item ID");
  return (
    <Modal>
      <FullItemImageView id={intItemId} />
    </Modal>
  );
}
