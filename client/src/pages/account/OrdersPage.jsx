import { motion } from 'framer-motion';
import { useOrders } from '../../hooks/useOrders';
import { formatPrice } from '../../utils/formatPrice';
import { Package } from 'lucide-react';

const STATUS_STYLES = {
  delivered: 'text-green-400 bg-green-400/10',
  shipped: 'text-blue-400 bg-blue-400/10',
  processing: 'text-champagne bg-champagne/10',
  cancelled: 'text-red-400 bg-red-400/10',
};

const OrdersPage = () => {
  const { data: orders, isLoading } = useOrders();

  if (isLoading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3].map(i => (
          <div key={i} className="h-28 bg-midnight border border-champagne/10 animate-pulse" />
        ))}
      </div>
    );
  }

  if (!orders?.length) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex flex-col items-center justify-center py-20 text-center"
      >
        <Package size={40} className="text-champagne/30 mb-4" />
        <p className="font-cormorant text-ivory text-2xl mb-2">No orders yet</p>
        <p className="font-jost text-stone text-sm">Your order history will appear here.</p>
      </motion.div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
      {orders.map((order, i) => (
        <motion.div
          key={order.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.06 }}
          className="bg-midnight border border-champagne/10 p-5"
        >
          <div className="flex items-start justify-between gap-4 mb-4">
            <div>
              <p className="font-jost text-ivory text-xs">{order.id}</p>
              <p className="font-jost text-stone text-[10px] mt-0.5">
                {new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
              </p>
            </div>
            <span className={`font-jost text-[9px] tracking-[0.1em] uppercase px-2 py-1 ${STATUS_STYLES[order.status?.toLowerCase()] || 'text-stone bg-stone/10'}`}>
              {order.status}
            </span>
          </div>

          <div className="flex gap-2 mb-4">
            {order.items?.slice(0, 4).map((item, j) => (
              <div key={j} className="w-12 h-12 overflow-hidden shrink-0">
                <img src={item.image || item.images?.[0]} alt={item.name} className="w-full h-full object-cover" />
              </div>
            ))}
            {order.items?.length > 4 && (
              <div className="w-12 h-12 bg-champagne/10 border border-champagne/15 flex items-center justify-center font-jost text-[10px] text-stone">
                +{order.items.length - 4}
              </div>
            )}
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="font-jost text-stone text-[10px]">{order.items?.length} items</p>
              <p className="font-cormorant text-champagne text-lg">{formatPrice(order.total)}</p>
            </div>
            <button className="btn-luxury btn-luxury-outline text-[9px] px-4 h-8">
              VIEW ORDER
            </button>
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
};

export default OrdersPage;
