// src/pages/SettingsPage.tsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { cn } from "@/utils/cn";
import { Button, Card, Input, Avatar, Tag } from "@/components/ui";
import {
  User,
  Mail,
  Lock,
  Bell,
  Palette,
  Globe,
  Shield,
  CreditCard,
  Crown,
  ChevronRight,
  Camera,
  Check,
  LogOut,
} from "lucide-react";

const SettingsPage: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("profile");

  const tabs = [
    { id: "profile", label: "个人资料", icon: User },
    { id: "account", label: "账号安全", icon: Lock },
    { id: "subscription", label: "订阅管理", icon: Crown },
    { id: "notifications", label: "通知设置", icon: Bell },
    { id: "preferences", label: "偏好设置", icon: Palette },
  ];

  return (
    <div className="max-w-4xl mx-auto animate-fade-in-up">
      <h1 className="font-display text-2xl font-bold text-text-primary mb-6">
        设置
      </h1>

      <div className="grid md:grid-cols-4 gap-6">
        {/* Sidebar */}
        <div className="md:col-span-1">
          <Card className="p-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "w-full flex items-center gap-3 px-4 py-3 rounded-kawaii-lg",
                  "transition-all duration-200 text-left",
                  activeTab === tab.id
                    ? "bg-candy-pink/10 text-candy-pink"
                    : "text-text-secondary hover:bg-text-primary/5"
                )}
              >
                <tab.icon className="w-5 h-5" />
                <span className="font-medium text-sm">{tab.label}</span>
              </button>
            ))}
          </Card>
        </div>

        {/* Content */}
        <div className="md:col-span-3">
          {activeTab === "profile" && <ProfileSettings />}
          {activeTab === "account" && <AccountSettings />}
          {activeTab === "subscription" && <SubscriptionSettings />}
          {activeTab === "notifications" && <NotificationSettings />}
          {activeTab === "preferences" && <PreferenceSettings />}
        </div>
      </div>
    </div>
  );
};

// Profile Settings
const ProfileSettings: React.FC = () => {
  return (
    <Card className="p-6">
      <h2 className="font-semibold text-text-primary mb-6">个人资料</h2>

      {/* Avatar */}
      <div className="flex items-center gap-6 mb-8">
        <div className="relative">
          <Avatar size="xl" fallback="乐" />
          <button className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-candy-pink text-white flex items-center justify-center shadow-kawaii-sm">
            <Camera className="w-4 h-4" />
          </button>
        </div>
        <div>
          <h3 className="font-medium text-text-primary">乐乐妈妈</h3>
          <p className="text-sm text-text-tertiary">点击更换头像</p>
        </div>
      </div>

      {/* Form */}
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-text-secondary mb-2">
            昵称
          </label>
          <Input defaultValue="乐乐妈妈" />
        </div>
        <div>
          <label className="block text-sm font-medium text-text-secondary mb-2">
            个人简介
          </label>
          <textarea
            className={cn(
              "w-full p-3 rounded-kawaii-lg border border-text-primary/10",
              "text-text-primary placeholder:text-text-tertiary",
              "focus:outline-none focus:border-candy-pink",
              "resize-none"
            )}
            rows={3}
            placeholder="介绍一下自己..."
            defaultValue="热爱给孩子创作绘本的妈妈 💕"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-text-secondary mb-2">
            宝宝年龄
          </label>
          <Input defaultValue="4岁" />
        </div>
      </div>

      <div className="mt-6 pt-6 border-t border-text-primary/5">
        <Button>保存修改</Button>
      </div>
    </Card>
  );
};

// Account Settings
const AccountSettings: React.FC = () => {
  return (
    <Card className="p-6">
      <h2 className="font-semibold text-text-primary mb-6">账号安全</h2>

      <div className="space-y-4">
        <div className="flex items-center justify-between p-4 rounded-kawaii-lg bg-text-primary/[0.02]">
          <div className="flex items-center gap-3">
            <Mail className="w-5 h-5 text-text-secondary" />
            <div>
              <p className="font-medium text-text-primary">邮箱</p>
              <p className="text-sm text-text-tertiary">lele@example.com</p>
            </div>
          </div>
          <Button variant="ghost" size="sm">
            修改
          </Button>
        </div>

        <div className="flex items-center justify-between p-4 rounded-kawaii-lg bg-text-primary/[0.02]">
          <div className="flex items-center gap-3">
            <Lock className="w-5 h-5 text-text-secondary" />
            <div>
              <p className="font-medium text-text-primary">密码</p>
              <p className="text-sm text-text-tertiary">••••••••</p>
            </div>
          </div>
          <Button variant="ghost" size="sm">
            修改
          </Button>
        </div>

        <div className="flex items-center justify-between p-4 rounded-kawaii-lg bg-text-primary/[0.02]">
          <div className="flex items-center gap-3">
            <Shield className="w-5 h-5 text-text-secondary" />
            <div>
              <p className="font-medium text-text-primary">两步验证</p>
              <p className="text-sm text-text-tertiary">未开启</p>
            </div>
          </div>
          <Button variant="ghost" size="sm">
            开启
          </Button>
        </div>
      </div>

      <div className="mt-8 pt-6 border-t border-text-primary/5">
        <Button
          variant="ghost"
          className="text-error"
          leftIcon={<LogOut className="w-4 h-4" />}
        >
          退出登录
        </Button>
      </div>
    </Card>
  );
};

// Subscription Settings
const SubscriptionSettings: React.FC = () => {
  const navigate = useNavigate();

  return (
    <Card className="p-6">
      <h2 className="font-semibold text-text-primary mb-6">订阅管理</h2>

      {/* Current Plan */}
      <div className="p-6 rounded-kawaii-xl bg-gradient-to-r from-candy-pink/10 to-candy-lavender/10 mb-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-kawaii-lg bg-gradient-dream flex items-center justify-center">
              <Crown className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-text-primary">亲子畅享版</h3>
              <p className="text-sm text-text-secondary">¥31/月（年付）</p>
            </div>
          </div>
          <Tag color="mint">当前方案</Tag>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-text-secondary">下次续费日期</span>
          <span className="text-text-primary">2024年12月15日</span>
        </div>
      </div>

      {/* Usage */}
      <div className="mb-6">
        <h3 className="font-medium text-text-primary mb-4">本月使用情况</h3>
        <div className="space-y-3">
          <div>
            <div className="flex justify-between text-sm mb-1">
              <span className="text-text-secondary">绘本创作</span>
              <span className="text-text-primary">28 / 无限</span>
            </div>
            <div className="h-2 bg-text-primary/10 rounded-full overflow-hidden">
              <div className="h-full w-full bg-gradient-to-r from-candy-mint to-candy-sky rounded-full" />
            </div>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-3">
        <Button variant="secondary" onClick={() => navigate("/pricing")}>
          查看其他方案
        </Button>
        <Button variant="ghost">取消订阅</Button>
      </div>
    </Card>
  );
};

// Notification Settings
const NotificationSettings: React.FC = () => {
  const [settings, setSettings] = useState({
    email: true,
    push: true,
    marketing: false,
    updates: true,
  });

  const toggleSetting = (key: keyof typeof settings) => {
    setSettings({ ...settings, [key]: !settings[key] });
  };

  return (
    <Card className="p-6">
      <h2 className="font-semibold text-text-primary mb-6">通知设置</h2>

      <div className="space-y-4">
        {[
          { key: "email", label: "邮件通知", desc: "接收重要更新和提醒" },
          { key: "push", label: "推送通知", desc: "接收实时消息推送" },
          {
            key: "marketing",
            label: "营销邮件",
            desc: "接收优惠活动和新功能介绍",
          },
          { key: "updates", label: "产品更新", desc: "接收新功能和改进通知" },
        ].map((item) => (
          <div
            key={item.key}
            className="flex items-center justify-between p-4 rounded-kawaii-lg bg-text-primary/[0.02]"
          >
            <div>
              <p className="font-medium text-text-primary">{item.label}</p>
              <p className="text-sm text-text-tertiary">{item.desc}</p>
            </div>
            <button
              onClick={() => toggleSetting(item.key as keyof typeof settings)}
              className={cn(
                "w-12 h-7 rounded-full transition-all duration-300 relative",
                settings[item.key as keyof typeof settings]
                  ? "bg-candy-pink"
                  : "bg-text-primary/20"
              )}
            >
              <div
                className={cn(
                  "absolute top-1 w-5 h-5 rounded-full bg-white shadow-sm transition-all duration-300",
                  settings[item.key as keyof typeof settings]
                    ? "left-6"
                    : "left-1"
                )}
              />
            </button>
          </div>
        ))}
      </div>
    </Card>
  );
};

// Preference Settings
const PreferenceSettings: React.FC = () => {
  return (
    <Card className="p-6">
      <h2 className="font-semibold text-text-primary mb-6">偏好设置</h2>

      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-text-secondary mb-3">
            默认画风
          </label>
          <div className="grid grid-cols-3 gap-3">
            {["水彩风", "卡通风", "日系治愈"].map((style, i) => (
              <button
                key={style}
                className={cn(
                  "p-3 rounded-kawaii-lg border-2 text-sm transition-all",
                  i === 0
                    ? "border-candy-pink bg-candy-pink/10 text-candy-pink"
                    : "border-text-primary/10 text-text-secondary hover:border-candy-pink-light"
                )}
              >
                {style}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-text-secondary mb-3">
            默认年龄段
          </label>
          <div className="grid grid-cols-4 gap-3">
            {["0-3岁", "3-6岁", "6-9岁", "9-12岁"].map((age, i) => (
              <button
                key={age}
                className={cn(
                  "p-3 rounded-kawaii-lg border-2 text-sm transition-all",
                  i === 1
                    ? "border-candy-pink bg-candy-pink/10 text-candy-pink"
                    : "border-text-primary/10 text-text-secondary hover:border-candy-pink-light"
                )}
              >
                {age}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-text-secondary mb-3">
            语言
          </label>
          <select className="w-full p-3 rounded-kawaii-lg border border-text-primary/10 text-text-primary focus:outline-none focus:border-candy-pink">
            <option>简体中文</option>
            <option>繁體中文</option>
            <option>English</option>
          </select>
        </div>
      </div>

      <div className="mt-6 pt-6 border-t border-text-primary/5">
        <Button>保存设置</Button>
      </div>
    </Card>
  );
};

export default SettingsPage;
