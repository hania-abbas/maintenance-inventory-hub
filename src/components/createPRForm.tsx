// src/components/createPRForm.tsx

import { useMemo, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import type { Item, PR, Session } from "@/state/AppStore";

type Props = {
  items: Item[];
  currentUser: Session; // email + role
  onCreatePR: (pr: PR, maybeNewItem?: Item) => void;
  onSuccess?: () => void;
};

function makeId(prefix = "PR") {
  return `${prefix}-${Math.random().toString(36).slice(2, 8)}-${Date.now()
    .toString(36)
    .slice(-4)}`;
}

export default function CreatePRForm({ items, currentUser, onCreatePR, onSuccess }: Props) {
  const [mode, setMode] = useState<"existing" | "new">("existing");

  // existing item fields
  const [itemId, setItemId] = useState<string>("");
  const [qty, setQty] = useState<number>(1);
  const [needBy, setNeedBy] = useState<string>(() =>
    new Date().toISOString().slice(0, 10)
  );
  const [notes, setNotes] = useState<string>("");

  // new item fields
  const [partNumber, setPartNumber] = useState("");
  const [description, setDescription] = useState("");
  const [site, setSite] = useState("");
  const [storeroom, setStoreroom] = useState("");

  const canSubmit = useMemo(() => {
    if (currentUser.role === "Viewer") return false;
    if (qty < 1) return false;
    if (!needBy) return false;
    if (mode === "existing") return !!itemId;
    return (
      partNumber.trim() !== "" &&
      description.trim() !== "" &&
      site.trim() !== "" &&
      storeroom.trim() !== ""
    );
  }, [currentUser.role, mode, itemId, qty, needBy, partNumber, description, site, storeroom]);

  function validate(): string | null {
    if (mode === "existing" && !itemId) return "Please select an existing item.";
    if (mode === "new") {
      if (!partNumber?.trim()) return "Part number is required.";
      if (!description?.trim()) return "Description is required.";
      if (!site?.trim()) return "Site is required.";
      if (!storeroom?.trim()) return "Storeroom is required.";
    }
    if (!Number.isFinite(qty) || qty <= 0) return "Quantity must be a positive number.";
    const today = new Date(); today.setHours(0,0,0,0);
    const need = new Date(needBy);
    if (isNaN(need.getTime()) || need < today ) return "Need-by date must be today or later.";
    return null;
  }



  function handleSubmit() {
    const err = validate()
    if (!canSubmit) return;
    if (err) { alert(err); return; }

    if (!canSubmit) return;

    const base = {
      id: makeId(),
      status: "New Request" as const,
      qty,
      needBy,
      notes: notes || undefined,
      createdAt: new Date().toISOString(),
      createdBy: currentUser.email,
    };

    if (mode === "existing") {
      const pr: PR = { ...base, mode: "existing", itemId };
      onCreatePR(pr);
    } else {
      const newItem: Item = {
        id: `itm-${Math.random().toString(36).slice(2, 8)}`,
        name: description,
        partNumber,
        site,
        storeroom,
        balance: 0,
      };
      const pr: PR = {
        ...base,
        mode: "new",
        newItem: { partNumber, description, site, storeroom },
      };
      onCreatePR(pr, newItem);
    }

    setNotes("");
    setQty(1);
    onSuccess?.();
  }

  return (
    <Card>
      <CardContent className="p-4 space-y-4">
        {/* Mode switch */}
        <div className="flex gap-2">
          <Button
            variant={mode === "existing" ? "default" : "secondary"}
            onClick={() => setMode("existing")}
          >
            Existing item
          </Button>
          <Button
            variant={mode === "new" ? "default" : "secondary"}
            onClick={() => setMode("new")}
          >
            New item
          </Button>
        </div>

        {/* Existing item */}
        {mode === "existing" && (
          <div className="grid gap-3">
            <div className="grid gap-2">
              <Label>Item</Label>
              <Select value={itemId} onValueChange={setItemId}>
                <SelectTrigger>
                  <SelectValue placeholder="Pick an item…" />
                </SelectTrigger>
                <SelectContent>
                  {items.map((it) => (
                    <SelectItem key={it.id} value={it.id}>
                      {it.name} — {it.partNumber} ({it.site}/{it.storeroom})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="grid gap-2">
                <Label htmlFor="qty">Quantity</Label>
                <Input
                  id="qty"
                  type="number"
                  min={1}
                  value={qty}
                  onChange={(e) => setQty(Math.max(1, Number(e.target.value || 1)))}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="needBy">Need by</Label>
                <Input
                  id="needBy"
                  type="date"
                  value={needBy}
                  onChange={(e) => setNeedBy(e.target.value)}
                />
              </div>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="notes">Notes (optional)</Label>
              <Input
                id="notes"
                placeholder="Short note for buyer…"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>
          </div>
        )}

        {/* New item */}
        {mode === "new" && (
          <div className="grid gap-3">
            <div className="grid gap-2">
              <Label htmlFor="pn">Part #</Label>
              <Input id="pn" value={partNumber} onChange={(e) => setPartNumber(e.target.value)} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="desc">Description</Label>
              <Input id="desc" value={description} onChange={(e) => setDescription(e.target.value)} />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="grid gap-2">
                <Label htmlFor="site">Site</Label>
                <Input id="site" value={site} onChange={(e) => setSite(e.target.value)} />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="storeroom">Storeroom</Label>
                <Input id="storeroom" value={storeroom} onChange={(e) => setStoreroom(e.target.value)} />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="grid gap-2">
                <Label htmlFor="qty2">Quantity</Label>
                <Input
                  id="qty2"
                  type="number"
                  min={1}
                  value={qty}
                  onChange={(e) => setQty(Math.max(1, Number(e.target.value || 1)))}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="needBy2">Need by</Label>
                <Input
                  id="needBy2"
                  type="date"
                  value={needBy}
                  onChange={(e) => setNeedBy(e.target.value)}
                />
              </div>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="notes2">Notes (optional)</Label>
              <Input
                id="notes2"
                placeholder="Short note for buyer…"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>
          </div>
        )}

        <div className="flex justify-end pt-2">
          <Button onClick={handleSubmit} disabled={!canSubmit}>
            Create PR
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
