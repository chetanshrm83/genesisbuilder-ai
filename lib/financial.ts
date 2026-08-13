export type MoneyFlowType =
  | "investment"
  | "revenue"
  | "expense"
  | "reinvestment"
  | "reserve"
  | "owner_withdrawal";

export type ProductStatus = "Research" | "Testing" | "Winner" | "Scaling" | "Losing" | "Discontinued";

export type MonthlyFinancial = {
  month: string;
  revenue: number;
  productCost: number;
  fulfillment: number;
  advertising: number;
  paymentFees: number;
  operatingExpenses: number;
  otherCosts: number;
  orders: number;
  refunds: number;
  customers: number;
  capital: number;
};

export type ProductMetric = {
  name: string;
  sku: string;
  supplier: string;
  supplierCost: number;
  sellingPrice: number;
  shippingCost: number;
  paymentFee: number;
  adAllocation: number;
  refundRate: number;
  orders: number;
  revenue: number;
  status: ProductStatus;
};

export type CampaignMetric = {
  name: string;
  platform: string;
  product: string;
  spend: number;
  impressions: number;
  clicks: number;
  orders: number;
  revenue: number;
  newCustomers: number;
};

export type ExpenseBreakdown = { category: string; amount: number };

export const profitTarget = 500000;

export const allocationDefaults = [
  { name: "Reinvestment", percentage: 50 },
  { name: "Growth Reserve", percentage: 20 },
  { name: "Emergency Reserve", percentage: 10 },
  { name: "Owner Profit", percentage: 20 }
];

export const demoMonthly: MonthlyFinancial[] = [
  { month: "Sep 2025", revenue: 720000, productCost: 285000, fulfillment: 72000, advertising: 155000, paymentFees: 18720, operatingExpenses: 86000, otherCosts: 12000, orders: 436, refunds: 14, customers: 402, capital: 325000 },
  { month: "Oct 2025", revenue: 845000, productCost: 326000, fulfillment: 84500, advertising: 182000, paymentFees: 21970, operatingExpenses: 91000, otherCosts: 18000, orders: 512, refunds: 17, customers: 471, capital: 398000 },
  { month: "Nov 2025", revenue: 980000, productCost: 371000, fulfillment: 99000, advertising: 214000, paymentFees: 25480, operatingExpenses: 96000, otherCosts: 21000, orders: 594, refunds: 20, customers: 543, capital: 486000 },
  { month: "Dec 2025", revenue: 1250000, productCost: 455000, fulfillment: 125000, advertising: 285000, paymentFees: 32500, operatingExpenses: 118000, otherCosts: 26000, orders: 758, refunds: 24, customers: 681, capital: 612000 },
  { month: "Jan 2026", revenue: 1425000, productCost: 512000, fulfillment: 143000, advertising: 318000, paymentFees: 37050, operatingExpenses: 126000, otherCosts: 31000, orders: 864, refunds: 29, customers: 778, capital: 765000 },
  { month: "Feb 2026", revenue: 1580000, productCost: 568000, fulfillment: 158000, advertising: 347000, paymentFees: 41080, operatingExpenses: 134000, otherCosts: 36000, orders: 958, refunds: 33, customers: 862, capital: 942000 },
  { month: "Mar 2026", revenue: 1775000, productCost: 621000, fulfillment: 177500, advertising: 386000, paymentFees: 46150, operatingExpenses: 146000, otherCosts: 39000, orders: 1076, refunds: 36, customers: 969, capital: 1138000 },
  { month: "Apr 2026", revenue: 1995000, productCost: 698000, fulfillment: 199500, advertising: 421000, paymentFees: 51870, operatingExpenses: 156000, otherCosts: 42000, orders: 1210, refunds: 41, customers: 1089, capital: 1375000 },
  { month: "May 2026", revenue: 2210000, productCost: 774000, fulfillment: 221000, advertising: 452000, paymentFees: 57460, operatingExpenses: 168000, otherCosts: 48000, orders: 1340, refunds: 44, customers: 1208, capital: 1642000 },
  { month: "Jun 2026", revenue: 2385000, productCost: 834000, fulfillment: 238500, advertising: 488000, paymentFees: 62010, operatingExpenses: 176000, otherCosts: 51000, orders: 1445, refunds: 49, customers: 1302, capital: 1926000 },
  { month: "Jul 2026", revenue: 2525000, productCost: 884000, fulfillment: 252500, advertising: 506000, paymentFees: 65650, operatingExpenses: 184000, otherCosts: 54000, orders: 1530, refunds: 51, customers: 1378, capital: 2235000 },
  { month: "Aug 2026", revenue: 2750000, productCost: 948000, fulfillment: 275000, advertising: 548000, paymentFees: 71500, operatingExpenses: 192000, otherCosts: 58500, orders: 1668, refunds: 50, customers: 1506, capital: 2600000 }
];

export const demoProducts: ProductMetric[] = [
  { name: "AeroBlend Portable Blender", sku: "AB-101", supplier: "Delhi Direct", supplierCost: 620, sellingPrice: 1899, shippingCost: 95, paymentFee: 49, adAllocation: 280, refundRate: 0.025, orders: 420, revenue: 797580, status: "Scaling" },
  { name: "GlowMist Humidifier", sku: "GM-204", supplier: "Shenzhen Select", supplierCost: 510, sellingPrice: 1599, shippingCost: 85, paymentFee: 42, adAllocation: 245, refundRate: 0.03, orders: 338, revenue: 540462, status: "Winner" },
  { name: "FlexPosture Corrector", sku: "FP-313", supplier: "Surat Wellness", supplierCost: 330, sellingPrice: 1199, shippingCost: 70, paymentFee: 31, adAllocation: 210, refundRate: 0.044, orders: 295, revenue: 353705, status: "Winner" },
  { name: "PetSip Travel Bottle", sku: "PS-144", supplier: "Mumbai Pet Co", supplierCost: 280, sellingPrice: 999, shippingCost: 62, paymentFee: 26, adAllocation: 190, refundRate: 0.021, orders: 250, revenue: 249750, status: "Testing" },
  { name: "Smart LED Makeup Mirror", sku: "SM-077", supplier: "Beauty Import Hub", supplierCost: 1180, sellingPrice: 2499, shippingCost: 140, paymentFee: 65, adAllocation: 420, refundRate: 0.08, orders: 185, revenue: 462315, status: "Losing" }
];

export const demoCampaigns: CampaignMetric[] = [
  { name: "AeroBlend Scale - Meta", platform: "Meta", product: "AeroBlend Portable Blender", spend: 182000, impressions: 920000, clicks: 28400, orders: 360, revenue: 683640, newCustomers: 344 },
  { name: "GlowMist Search Intent", platform: "Google", product: "GlowMist Humidifier", spend: 126000, impressions: 310000, clicks: 15400, orders: 246, revenue: 393354, newCustomers: 232 },
  { name: "FlexPosture UGC Test", platform: "TikTok", product: "FlexPosture Corrector", spend: 84000, impressions: 540000, clicks: 19800, orders: 171, revenue: 205029, newCustomers: 160 },
  { name: "Mirror Influencer Batch", platform: "Influencer", product: "Smart LED Makeup Mirror", spend: 96000, impressions: 210000, clicks: 7300, orders: 61, revenue: 152439, newCustomers: 58 }
];

export const demoExpenseBreakdown: ExpenseBreakdown[] = [
  { category: "Advertising", amount: 548000 },
  { category: "Product", amount: 948000 },
  { category: "Fulfillment", amount: 275000 },
  { category: "Payment", amount: 71500 },
  { category: "Technology", amount: 62000 },
  { category: "Operations", amount: 188500 }
];

export function calculateFinancials(period: MonthlyFinancial) {
  const grossProfit = period.revenue - period.productCost - period.fulfillment;
  const contributionProfit = grossProfit - period.advertising - period.paymentFees;
  const netProfit = contributionProfit - period.operatingExpenses - period.otherCosts;
  const totalExpenses = period.productCost + period.fulfillment + period.advertising + period.paymentFees + period.operatingExpenses + period.otherCosts;
  return {
    grossProfit,
    contributionProfit,
    netProfit,
    totalExpenses,
    netMargin: period.revenue ? netProfit / period.revenue : 0,
    aov: period.orders ? period.revenue / period.orders : 0,
    roas: period.advertising ? period.revenue / period.advertising : 0,
    cac: period.customers ? period.advertising / period.customers : 0,
    refundRate: period.orders ? period.refunds / period.orders : 0
  };
}

export function formatINR(value: number) {
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(value);
}

export function formatPercent(value: number) {
  return `${(value * 100).toFixed(1)}%`;
}

export function productProfit(product: ProductMetric) {
  const unitCost = product.supplierCost + product.shippingCost + product.paymentFee + product.adAllocation;
  const netProfit = (product.sellingPrice - unitCost) * product.orders;
  return { netProfit, margin: product.revenue ? netProfit / product.revenue : 0 };
}

export function campaignProfit(campaign: CampaignMetric) {
  return {
    roas: campaign.spend ? campaign.revenue / campaign.spend : 0,
    cac: campaign.newCustomers ? campaign.spend / campaign.newCustomers : 0,
    profit: campaign.revenue - campaign.spend
  };
}
