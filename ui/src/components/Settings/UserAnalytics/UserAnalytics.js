import React, { useEffect, useState, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Select, DatePicker, Card, Spin, Alert } from "antd";
import { Line } from "@ant-design/charts";
import "./UserAnalytics.scss";
import dayjs from "dayjs";
import Breadcrumbs from "../../common/Breadcrumbs/Breadcrumbs";
import { fetchAnalyticsData } from "../../../store/actions/userAnalyticsActions";
import { loadUserList } from "../../../store/actions/RagActions";

const { RangePicker } = DatePicker;

// Time range options
const timeOptions = [
    { label: "Last Week", value: "last_week", days: 7 },
    { label: "Last 2 Weeks", value: "last_2_weeks", days: 14 },
    { label: "Last Month", value: "last_month", days: 30 },
    { label: "Last 2 Months", value: "last_2_months", days: 60 },
    { label: "Last 6 Months", value: "last_6_months", days: 180 },
    { label: "Custom", value: "custom" },
];

const ALL_USERS_OPTION = { label: "All Users", value: "ALL_USERS" };

const UserAnalytics = () => {
    const dispatch = useDispatch();
    const { data: analyticsData, loading, error } = useSelector(
        (state) => state.userAnalyticsReducer
    );

    // User list state
    // Redux user list from RagReducer
    const users = useSelector((state) => state.RagReducer.users);
    const usersIsLoading = useSelector((state) => state.RagReducer.isLoading);
    const usersError = useSelector((state) => state.RagReducer.error);

    const [userOptions, setUserOptions] = useState([ALL_USERS_OPTION]);
    const [selectedUsers, setSelectedUsers] = useState([ALL_USERS_OPTION.value]);
    const [timeRange, setTimeRange] = useState("last_week");
    const [customDates, setCustomDates] = useState([
        dayjs().subtract(6, "day"),
        dayjs(),
    ]);

    // Fetch user list on mount
    useEffect(() => {
        dispatch(loadUserList());
    }, []);

    useEffect(() => {
        if (Array.isArray(users) && users.length > 0) {
            const usersData = users.map((u) => ({
                label: u.username,
                value: String(u.id),
            }));
            setUserOptions([ALL_USERS_OPTION, ...usersData]);
        } else {
            setUserOptions([ALL_USERS_OPTION]);
        }
    }, [users]);

    // Compute date range
    const { startDate, endDate } = useMemo(() => {
        if (timeRange === "custom" && customDates[0] && customDates[1]) {
            return { startDate: customDates[0], endDate: customDates[1] };
        }
        const option = timeOptions.find((opt) => opt.value === timeRange);
        const days = option && option.days ? option.days : 7;
        return {
            startDate: dayjs().subtract(days - 1, "day"),
            endDate: dayjs(),
        };
    }, [timeRange, customDates]);

    // Build API params
    const apiParams = useMemo(() => {
        let params = {};
        // User param
        if (
            selectedUsers.length === 1 &&
            selectedUsers[0] === ALL_USERS_OPTION.value
        ) {
            // No user_id param for all users
        } else if (selectedUsers.length > 0) {
            params.user_id = selectedUsers.join(",");
        }
        // Time period or custom dates
        if (timeRange === "custom" && startDate && endDate) {
            params.start_date = startDate.format("YYYY-MM-DD");
            params.end_date = endDate.format("YYYY-MM-DD");
        } else {
            params.time_period = timeRange;
        }
        return params;
    }, [selectedUsers, timeRange, startDate, endDate]);

    // Fetch analytics data when filters change (use correct endpoint)
    useEffect(() => {
        // fetchAnalyticsData already uses /api/app-bot-message-usage/ in the action
        dispatch(fetchAnalyticsData(apiParams));
    }, [apiParams]);

    // Handle user selection logic for "All Users"
    const handleUserChange = (values) => {
        if (values.length === 0) {
            setSelectedUsers([ALL_USERS_OPTION.value]);
        } else if (values.includes(ALL_USERS_OPTION.value) && values.length > 1) {
            // If "All Users" is selected with other users, remove "All Users" and keep only the other users
            setSelectedUsers(values.filter((v) => v !== ALL_USERS_OPTION.value));
        } else {
            setSelectedUsers(values);
        }
    };

    // Removed debug logs
    // useEffect(() => {
    //     console.log("selectedUsers:", selectedUsers, selectedUsers.map(v => typeof v));
    //     console.log("userOptions:", userOptions, userOptions.map(opt => ({ value: opt.value, type: typeof opt.value })));
    // }, [selectedUsers, userOptions]);

    // Chart data mapping
    const chartData = useMemo(() => {
        if (!analyticsData?.data || !Array.isArray(analyticsData?.data)) return [];
        return analyticsData?.data?.map((item) => ({
            period: item.period,
            app: item.app_name,
            bot_messages: item.bot_messages,
        }));
    }, [analyticsData]);

    // Responsive chart height based on screen size and available space
    const getChartHeight = () => {
        const w = window.innerWidth;
        const h = window.innerHeight;
        // Estimate header + controls + margins (breadcrumbs, heading, controls card, paddings)
        // This is a rough estimate, adjust as needed for your actual layout
        const estimatedHeaderAndControls = 220; // px
        const available = h - estimatedHeaderAndControls;
        if (w >= 1200) return Math.max(360, Math.min(420, available));
        if (w >= 900) return Math.max(320, Math.min(380, available));
        return Math.max(180, Math.min(220, available));
    };

    const [chartHeight, setChartHeight] = useState(getChartHeight());

    useEffect(() => {
        const handleResize = () => setChartHeight(getChartHeight());
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    const config = {
        data: chartData,
        xField: "period",
        yField: "bot_messages",
        shapeField: "line",
        colorField: "app",
        axis: {
            x: { title: 'Time Period' },
            y: { title: 'No. of requests' },
        },
        legend: { size: false },
        style: {
            lineWidth: 2,
        },
        padding: [60, 60, 40, 40],
        height: chartHeight,
    };

    return (
        <div className="user-analytics-page">
            <div className="breadcrumbs_container">
                <Breadcrumbs />
            </div>
            <div className="Header_Container">
                <div className="heading">User Analytics</div>
            </div>
            <Card className="analytics-controls-card">
                <div className="analytics-controls">
                    <div className="analytics-control">
                        <label className="analytics-label">Select Users:</label>
                        {usersIsLoading && userOptions.length <= 1 ? (
                            <Spin size="small" />
                        ) : (
                            <Select
                                mode="multiple"
                                allowClear
                                style={{ width: 240 }}
                                placeholder="Select users"
                                value={selectedUsers}
                                onChange={handleUserChange}
                                options={userOptions}
                                maxTagCount={1}
                                maxTagPlaceholder={omittedValues => `+${omittedValues.length} more`}
                            />
                        )}
                        {usersError && (
                            <Alert
                                message={usersError}
                                type="error"
                                showIcon
                                style={{ marginTop: 8 }}
                            />
                        )}
                    </div>
                    <div className="analytics-control">
                        <label className="analytics-label">Time Range:</label>
                        <Select
                            style={{ minWidth: 180 }}
                            value={timeRange}
                            onChange={setTimeRange}
                            options={timeOptions}
                        />
                    </div>
                    {timeRange === "custom" && (
                        <div className="analytics-control">
                            <label className="analytics-label">Custom Dates:</label>
                            <RangePicker
                                value={customDates}
                                onChange={(dates) => setCustomDates(dates)}
                                allowClear={false}
                                disabledDate={(current) =>
                                    current && current > dayjs().endOf("day")
                                }
                            />
                        </div>
                    )}
                </div>
            </Card>
            <Card className="analytics-chart-card">
                {loading ? (
                    <Spin size="large" />
                ) : error ? (
                    <Alert message={error} type="error" showIcon />
                ) : (
                    <>
                        <Line {...config} />
                        {analyticsData?.units && (
                            <div className="analytics-units">
                                {`X-axis units : ${analyticsData.units}`}
                            </div>
                        )}
                    </>
                )}
            </Card>
        </div>
    );
};

export default UserAnalytics;
