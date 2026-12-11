
import type { CartItem as CartItemType } from "../types";

interface Props {
  item: CartItemType;
  onUpdate: (id: string | number, quantity: number) => void;
  onRemove: (id: string | number) => void;
}
export default function CartItem({
  item,
  onUpdate,
  onRemove,
}: Props) {
  return (
    <div className="flex items-center gap-4 bg-white p-4 rounded-xl shadow-sm">

      <div className="w-20 h-20 bg-amber-100 rounded-xl flex items-center justify-center text-4xl">
        {item.image}
      </div>

      <div className="flex-1 min-w-0">
        <h3 className="font-bold text-amber-950">
          {item.name}
        </h3>

        <p className="text-sm text-gray-500">
          {item.weight}
        </p>

        <p className="font-bold text-amber-800 mt-1">
          ₱{item.price * item.quantity}
        </p>
      </div>

      <div className="flex flex-col items-end gap-3">

        <button
          onClick={() => onRemove(item.id)}
          className="text-red-500 text-xs font-semibold"
        >
          Remove
        </button>

        <div className="flex items-center gap-3">
          <button
            onClick={() =>
              onUpdate(item.id, item.quantity - 1)
            }
            className="w-8 h-8 rounded bg-amber-100 font-bold"
          >
            -
          </button>

          <span className="font-bold">
            {item.quantity}
          </span>

          <button
            onClick={() =>
              onUpdate(item.id, item.quantity + 1)
            }
            className="w-8 h-8 rounded bg-amber-100 font-bold"
          >
            +
          </button>
        </div>

      </div>
    </div>
  );
}
