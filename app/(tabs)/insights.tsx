import {Text, View, FlatList} from 'react-native'
import {SafeAreaView as RNSafeAreaView} from "react-native-safe-area-context";
import { styled } from "nativewind";
import {useMemo} from "react";
import dayjs from "dayjs";
import {useSubscriptionStore} from "@/lib/subscriptionStore";
import {formatCurrency} from "@/lib/utils";
const SafeAreaView = styled(RNSafeAreaView);

const Insights = () => {
    const { subscriptions } = useSubscriptionStore();

    const insights = useMemo(() => {
        const normalized = subscriptions.map((subscription) => {
            const billingValue = subscription.billing?.toLowerCase() || "";
            const isYearlyBilling = billingValue.includes("year");
            const monthlyCost = isYearlyBilling ? subscription.price / 12 : subscription.price;
            const yearlyCost = isYearlyBilling ? subscription.price : subscription.price * 12;

            return {
                ...subscription,
                monthlyCost,
                yearlyCost,
            };
        });

        const monthlySpend = normalized.reduce((sum, subscription) => sum + subscription.monthlyCost, 0);
        const yearlySpend = normalized.reduce((sum, subscription) => sum + subscription.yearlyCost, 0);

        const activeCount = normalized.filter((subscription) => subscription.status === "active").length;
        const pausedCount = normalized.filter((subscription) => subscription.status === "paused").length;
        const cancelledCount = normalized.filter((subscription) => subscription.status === "cancelled").length;

        const byCategoryMap = normalized.reduce<Record<string, number>>((acc, subscription) => {
            const key = subscription.category?.trim() || "Other";
            acc[key] = (acc[key] ?? 0) + subscription.monthlyCost;
            return acc;
        }, {});

        const topCategories = Object.entries(byCategoryMap)
            .map(([category, total]) => ({ category, total }))
            .sort((a, b) => b.total - a.total)
            .slice(0, 3);

        const now = dayjs();
        const nextMonth = now.add(30, "day");
        const upcomingCount = normalized.filter((subscription) => {
            if (!subscription.renewalDate) return false;
            const renewalDate = dayjs(subscription.renewalDate);
            return renewalDate.isAfter(now) && renewalDate.isBefore(nextMonth);
        }).length;

        const mostExpensive = normalized
            .slice()
            .sort((a, b) => b.monthlyCost - a.monthlyCost)[0];

        return {
            monthlySpend,
            yearlySpend,
            activeCount,
            pausedCount,
            cancelledCount,
            upcomingCount,
            topCategories,
            mostExpensive,
        };
    }, [subscriptions]);

    return (
        <SafeAreaView className="flex-1 bg-background p-5">
            <FlatList
                data={insights.topCategories}
                keyExtractor={(item) => item.category}
                contentContainerClassName="pb-10"
                ListHeaderComponent={(
                    <View>
                        <Text className="text-3xl font-sans-bold text-primary mb-5">Insights</Text>

                        <View className="home-balance-card min-h-0">
                            <Text className="home-balance-label">Estimated Monthly Spend</Text>
                            <Text className="text-4xl font-sans-extrabold text-white">
                                {formatCurrency(insights.monthlySpend)}
                            </Text>
                            <Text className="text-base font-sans-medium text-white/80">
                                Annual projection: {formatCurrency(insights.yearlySpend)}
                            </Text>
                        </View>

                        <View className="mt-5 flex-row gap-3">
                            <View className="flex-1 rounded-2xl border border-border bg-card p-4">
                                <Text className="text-sm font-sans-medium text-muted-foreground">Active</Text>
                                <Text className="mt-2 text-2xl font-sans-bold text-primary">{insights.activeCount}</Text>
                            </View>
                            <View className="flex-1 rounded-2xl border border-border bg-card p-4">
                                <Text className="text-sm font-sans-medium text-muted-foreground">Paused</Text>
                                <Text className="mt-2 text-2xl font-sans-bold text-primary">{insights.pausedCount}</Text>
                            </View>
                            <View className="flex-1 rounded-2xl border border-border bg-card p-4">
                                <Text className="text-sm font-sans-medium text-muted-foreground">Cancelled</Text>
                                <Text className="mt-2 text-2xl font-sans-bold text-primary">{insights.cancelledCount}</Text>
                            </View>
                        </View>

                        <View className="mt-5 rounded-2xl border border-border bg-card p-4">
                            <Text className="text-lg font-sans-bold text-primary">What to watch</Text>
                            <Text className="mt-3 text-sm font-sans-medium text-muted-foreground">
                                Renewals in next 30 days: <Text className="font-sans-bold text-primary">{insights.upcomingCount}</Text>
                            </Text>
                            <Text className="mt-2 text-sm font-sans-medium text-muted-foreground">
                                Highest monthly cost:{" "}
                                <Text className="font-sans-bold text-primary">
                                    {insights.mostExpensive ? `${insights.mostExpensive.name} (${formatCurrency(insights.mostExpensive.monthlyCost)})` : "N/A"}
                                </Text>
                            </Text>
                        </View>

                        <Text className="text-2xl font-sans-bold text-primary mt-6 mb-3">Top Categories</Text>
                    </View>
                )}
                renderItem={({ item, index }) => (
                    <View className="rounded-2xl border border-border bg-card p-4 mb-3">
                        <View className="flex-row items-center justify-between">
                            <View className="flex-row items-center gap-3">
                                <View className="size-9 rounded-full bg-accent items-center justify-center">
                                    <Text className="font-sans-bold text-primary">{index + 1}</Text>
                                </View>
                                <Text className="text-base font-sans-semibold text-primary">{item.category}</Text>
                            </View>
                            <Text className="text-base font-sans-bold text-primary">{formatCurrency(item.total)}</Text>
                        </View>
                    </View>
                )}
                ListEmptyComponent={(
                    <View className="rounded-2xl border border-border bg-card p-4">
                        <Text className="text-sm font-sans-medium text-muted-foreground">
                            Add subscriptions to unlock insights.
                        </Text>
                    </View>
                )}
                showsVerticalScrollIndicator={false}
            />
        </SafeAreaView>
    )
}
export default Insights
