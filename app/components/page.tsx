"use client";
import NavTree from "@/components/ui/nav-tree";
import { FileIcon } from "@phosphor-icons/react";

const Page = () => {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="max-w-md">
        <NavTree activeHref="/components">
          <NavTree.Item>
            <NavTree.Trigger href="/orders">
              <FileIcon size={16} />
              Orders
            </NavTree.Trigger>
            <NavTree.Group>
              <NavTree.SubItem href="/orders/drafts">Drafts</NavTree.SubItem>
              <NavTree.SubItem href="/orders/checkouts">
                Abandoned checkouts
              </NavTree.SubItem>
              <NavTree.SubItem href="/dfd/fdfd">Products</NavTree.SubItem>
            </NavTree.Group>
          </NavTree.Item>
          <NavTree.Item>
            <NavTree.Trigger href="/components">
              <FileIcon size={16} />
              Customers
            </NavTree.Trigger>
            <NavTree.Group>
              <NavTree.SubItem href="/componentss" className="">detaisl</NavTree.SubItem>
              <NavTree.SubItem href="/components">orders</NavTree.SubItem>
            </NavTree.Group>
          </NavTree.Item>
        </NavTree>
      </div>
    </div>
  );
};

export default Page;
