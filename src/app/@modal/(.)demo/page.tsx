import DemoForm from "@/app/components/DemoForm";
import Modal from "@/app/components/generic/Modal";

export default function InterceptedDemoPage() {
  return (
    <Modal>
      <DemoForm inModal />
    </Modal>
  );
}
