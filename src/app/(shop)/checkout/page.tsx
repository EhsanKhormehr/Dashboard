import { getCurrentUser } from "@/features/auth/utils/getCurrentUser";
import CheckoutWrapper from "@/features/shop/checkout/components/checkout-wrapper";
import { redirect } from "next/navigation";

const Checkout = async () => {
  const currentUser = await getCurrentUser();
  if (!currentUser) redirect("/login?callbackUrl=%2Fcheckout");

  return <CheckoutWrapper />;
};

export default Checkout;
