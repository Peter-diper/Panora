"use client";

import Image from "next/image";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

type ModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  imageSrc: string | null;
};

const Modal = ({ open, onOpenChange, imageSrc }: ModalProps) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl">
        <DialogHeader>
          <DialogTitle>Image Preview</DialogTitle>
        </DialogHeader>

        {imageSrc && (
          <div className="flex max-h-[75vh] items-center justify-center">
            <Image
              src={imageSrc}
              alt="Product image preview"
              width={1200}
              height={1200}
              className="max-h-[70vh] w-auto max-w-full rounded-lg object-contain"
            />
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default Modal;
