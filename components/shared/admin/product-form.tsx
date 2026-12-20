"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Controller, useForm, type SubmitHandler } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import slugify from "slugify";
import Image from "next/image";

import type { Product } from "@/types";
import { productDefaultValues } from "@/lib/const";
import { productFormSchema } from "@/lib/validators";

import { UploadButton } from "../../../lib/uploadthing";
import {
  createProduct,
  updateProduct,
} from "../../../lib/actions/product.actions";

import { toast } from "../../ui/toast";
import Modal from "@/components/shared/modal";

import { Field, FieldSet, FieldError, FieldLabel } from "@/components/ui/field";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

type ProductFormProps = {
  type: "Create" | "Update";
  product?: Product;
  productId?: string;
};

type ProductFormInput = z.input<typeof productFormSchema>;
type ProductFormOutput = z.output<typeof productFormSchema>;

const ProductForm = ({ type, product, productId }: ProductFormProps) => {
  const router = useRouter();

  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const form = useForm<ProductFormInput, undefined, ProductFormOutput>({
    resolver: zodResolver(productFormSchema),
    defaultValues:
      product && type === "Update" ? product : productDefaultValues,
  });

  const images = form.watch("images") ?? [];

  // Generate slug
  const handleGenerateSlug = () => {
    const name = form.getValues("name");

    form.setValue("slug", slugify(name, { lower: true }), {
      shouldDirty: true,
      shouldValidate: true,
    });
  };

  // Handle image upload
  const handleImageUpload = (url: string) => {
    const currentImages = form.getValues("images") ?? [];

    form.setValue("images", [...currentImages, url], {
      shouldDirty: true,
      shouldValidate: true,
    });
  };

  // Handle form submission
  const onSubmit: SubmitHandler<ProductFormOutput> = async (values) => {
    if (type === "Create") {
      const res = await createProduct(values);

      if (!res.success) {
        toast.add({
          type: "error",
          description: res.message,
        });
        return;
      }

      toast.add({
        description: res.message,
      });

      router.push("/admin/products");
      return;
    }

    if (!productId) {
      router.push("/admin/products");
      return;
    }

    const res = await updateProduct({
      ...values,
      id: productId,
    });

    if (!res.success) {
      toast.add({
        type: "error",
        description: res.message,
      });
      return;
    }

    toast.add({
      description: res.message,
    });

    router.push("/admin/products");
  };

  return (
    <form
      onSubmit={form.handleSubmit(onSubmit)}
      method="post"
      className="space-y-8"
    >
      {/* Name & Slug */}
      <div className="grid gap-5 md:grid-cols-2">
        <FieldSet>
          <Controller
            control={form.control}
            name="name"
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel>Name</FieldLabel>
                <Input placeholder="Enter product name" {...field} />
                <FieldError />
              </Field>
            )}
          />
        </FieldSet>

        <FieldSet>
          <Controller
            control={form.control}
            name="slug"
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel>Slug</FieldLabel>

                <div className="flex flex-col gap-2 sm:flex-row">
                  <Input placeholder="Enter product slug" {...field} />

                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleGenerateSlug}
                  >
                    Generate
                  </Button>
                </div>

                <FieldError />
              </Field>
            )}
          />
        </FieldSet>
      </div>

      {/* Category & Brand */}
      <div className="grid gap-5 md:grid-cols-2">
        <FieldSet>
          <Controller
            control={form.control}
            name="category"
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel>Category</FieldLabel>
                <Input placeholder="Enter category" {...field} />
                <FieldError />
              </Field>
            )}
          />
        </FieldSet>

        <FieldSet>
          <Controller
            control={form.control}
            name="brand"
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel>Brand</FieldLabel>
                <Input placeholder="Enter product brand" {...field} />
                <FieldError />
              </Field>
            )}
          />
        </FieldSet>
      </div>

      {/* Price & Stock */}
      <div className="grid gap-5 md:grid-cols-2">
        <FieldSet>
          <Controller
            control={form.control}
            name="price"
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel>Price</FieldLabel>
                <Input placeholder="Enter product price" {...field} />
                <FieldError />
              </Field>
            )}
          />
        </FieldSet>

        <FieldSet>
          <Controller
            control={form.control}
            name="stock"
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel>Stock</FieldLabel>
                <Input
                  type="number"
                  placeholder="Enter product stock"
                  {...field}
                  value={String(field.value ?? "")}
                />
                <FieldError />
              </Field>
            )}
          />
        </FieldSet>
      </div>

      {/* Images */}
      <div className="upload-field">
        <FieldSet>
          <Controller
            control={form.control}
            name="images"
            render={({ fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel>Images</FieldLabel>

                <div className="flex flex-wrap items-center gap-3">
                  {images.map((image) => (
                    <button
                      key={image}
                      type="button"
                      onClick={() => setSelectedImage(image)}
                      className="cursor-zoom-in overflow-hidden rounded-md"
                    >
                      <Image
                        src={image}
                        alt="Product image"
                        width={100}
                        height={100}
                        className="h-20 w-20 rounded-md object-cover transition-transform duration-200 hover:scale-105"
                      />
                    </button>
                  ))}

                  <UploadButton
                    endpoint="imageUploader"
                    appearance={{
                      button:
                        "bg-background text-foreground border border-input rounded-lg px-5 py-2.5 text-sm font-semibold shadow-sm hover:bg-accent hover:text-accent-foreground transition-colors",
                      allowedContent: "text-muted-foreground text-xs mt-2",
                    }}
                    onClientUploadComplete={(res) => {
                      const uploadedImage = res[0]?.url;

                      if (uploadedImage) {
                        handleImageUpload(uploadedImage);
                      }
                    }}
                    onUploadError={(error: Error) => {
                      toast.add({
                        type: "error",
                        description: error.message,
                      });
                    }}
                  />
                </div>

                <FieldError />
              </Field>
            )}
          />
        </FieldSet>
      </div>

      {/* Image Preview Modal */}
      <Modal
        open={!!selectedImage}
        onOpenChange={(open) => {
          if (!open) setSelectedImage(null);
        }}
        imageSrc={selectedImage}
      />

      {/* Description */}
      <FieldSet>
        <Controller
          control={form.control}
          name="description"
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel>Description</FieldLabel>
              <Textarea
                placeholder="Enter product description"
                className="min-h-32 resize-none overflow-x-hidden whitespace-pre-wrap [overflow-wrap:anywhere]"
                {...field}
              />
              <FieldError />
            </Field>
          )}
        />
      </FieldSet>

      {/* Submit */}
      <Button type="submit" disabled={form.formState.isSubmitting}>
        {form.formState.isSubmitting ? "Submitting..." : `${type} Product`}
      </Button>
    </form>
  );
};

export default ProductForm;
