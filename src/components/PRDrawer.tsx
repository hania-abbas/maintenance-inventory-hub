// src/components/PRDrawer.tsx

import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { useAppStore } from "@/state/AppStore";
import CreatePRForm from "@/components/createPRForm";
import type { Item, PR } from "@/state/AppStore";

export default function PRDrawer() {
  const { prDrawerOpen, setPrDrawerOpen, items, session, setItems, setPrs } = useAppStore();

  const handleCreatePR = (pr: PR, maybeNewItem?: Item) => {
    setPrs(prev => [pr, ...prev]);
    if (maybeNewItem) setItems(prev => [maybeNewItem, ...prev]);
  };

  return (
    <Sheet open={prDrawerOpen} onOpenChange={setPrDrawerOpen}>
      <SheetContent className="w-[520px] sm:w-[560px]">
        <SheetHeader>
          <SheetTitle>Purchase Requests</SheetTitle>
        </SheetHeader>

        <div className="mt-4">
          <CreatePRForm
            items={items}
            currentUser={session}
            onCreatePR={handleCreatePR}
            onSuccess={() => setPrDrawerOpen(false)}
          />
        </div>
      </SheetContent>
    </Sheet>
  );
}
