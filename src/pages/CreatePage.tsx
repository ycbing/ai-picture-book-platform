import React from "react";
import { Card, Button, Input, Tag } from "@/components/ui";
import {
  Wand2,
  Sparkles,
  Image,
  Type,
  ChevronRight,
  Palette,
} from "lucide-react";

const CreatePage: React.FC = () => {
  const [step, setStep] = React.useState(1);

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in-up">
      {/* Header */}
      <div>
        <h1 className="font-display text-2xl font-bold text-text-primary mb-2">
          创作新绘本 ✨
        </h1>
        <p className="text-text-secondary">让我们一起创作一个精彩的故事吧！</p>
      </div>

      {/* Progress Steps */}
      <div className="flex items-center gap-2">
        {[1, 2, 3, 4].map((s) => (
          <React.Fragment key={s}>
            <StepIndicator
              step={s}
              currentStep={step}
              label={["故事主题", "角色设定", "风格选择", "生成预览"][s - 1]}
            />
            {s < 4 && (
              <div
                className={`flex-1 h-0.5 ${
                  s < step ? "bg-candy-pink" : "bg-text-primary/10"
                }`}
              />
            )}
          </React.Fragment>
        ))}
      </div>

      {/* Step Content */}
      <Card className="p-8">
        {step === 1 && <StoryThemeStep />}
        {step === 2 && <CharacterStep />}
        {step === 3 && <StyleStep />}
        {step === 4 && <PreviewStep />}
      </Card>

      {/* Navigation */}
      <div className="flex justify-between">
        <Button
          variant="ghost"
          onClick={() => setStep(Math.max(1, step - 1))}
          disabled={step === 1}
        >
          上一步
        </Button>
        <Button
          onClick={() => setStep(Math.min(4, step + 1))}
          rightIcon={
            step < 4 ? (
              <ChevronRight className="w-4 h-4" />
            ) : (
              <Sparkles className="w-4 h-4" />
            )
          }
        >
          {step < 4 ? "下一步" : "开始生成"}
        </Button>
      </div>
    </div>
  );
};

// Step Indicator
interface StepIndicatorProps {
  step: number;
  currentStep: number;
  label: string;
}

const StepIndicator: React.FC<StepIndicatorProps> = ({
  step,
  currentStep,
  label,
}) => {
  const isActive = step === currentStep;
  const isCompleted = step < currentStep;

  return (
    <div className="flex flex-col items-center gap-2">
      <div
        className={`
          w-10 h-10 rounded-full flex items-center justify-center
          font-semibold text-sm
          transition-all duration-200
          ${isActive ? "bg-candy-pink text-white shadow-kawaii-pink" : ""}
          ${isCompleted ? "bg-candy-mint text-white" : ""}
          ${
            !isActive && !isCompleted
              ? "bg-text-primary/10 text-text-tertiary"
              : ""
          }
        `}
      >
        {isCompleted ? "✓" : step}
      </div>
      <span
        className={`text-xs ${
          isActive ? "text-candy-pink font-medium" : "text-text-tertiary"
        }`}
      >
        {label}
      </span>
    </div>
  );
};

// Step 1: Story Theme
const StoryThemeStep: React.FC = () => {
  const themes = [
    { id: "adventure", label: "冒险", emoji: "🗺️" },
    { id: "friendship", label: "友情", emoji: "🤝" },
    { id: "family", label: "亲情", emoji: "👨‍👩‍👧" },
    { id: "nature", label: "自然", emoji: "🌿" },
    { id: "fantasy", label: "奇幻", emoji: "🦄" },
    { id: "science", label: "科学", emoji: "🔬" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-lg font-semibold text-text-primary mb-2">
          故事主题
        </h2>
        <p className="text-sm text-text-secondary">
          选择一个主题，或者直接描述你想要的故事
        </p>
      </div>

      <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
        {themes.map((theme) => (
          <button
            key={theme.id}
            className="p-4 rounded-kawaii-lg border-2 border-text-primary/10 hover:border-candy-pink hover:bg-candy-pink/5 transition-all duration-200 text-center"
          >
            <span className="text-2xl mb-2 block">{theme.emoji}</span>
            <span className="text-sm text-text-primary">{theme.label}</span>
          </button>
        ))}
      </div>

      <div className="pt-4">
        <Input
          label="或者，描述你的故事想法"
          placeholder="例如：一只小猫咪在森林里迷路了，遇到了很多有趣的朋友..."
        />
      </div>

      <div className="flex items-center gap-2 p-4 bg-candy-lemon/10 rounded-kawaii-md">
        <Wand2 className="w-5 h-5 text-candy-lemon-dark" />
        <span className="text-sm text-text-secondary">
          提示：描述越详细，AI 生成的故事越精彩哦！
        </span>
      </div>
    </div>
  );
};

// Step 2: Character
const CharacterStep: React.FC = () => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-lg font-semibold text-text-primary mb-2">
          角色设定
        </h2>
        <p className="text-sm text-text-secondary">设定故事的主角和配角</p>
      </div>

      <div className="space-y-4">
        <Card variant="accent" accentColor="pink">
          <div className="flex items-start gap-4">
            <div className="w-16 h-16 rounded-kawaii-lg bg-candy-pink/10 flex items-center justify-center">
              <span className="text-3xl">🐰</span>
            </div>
            <div className="flex-1">
              <Input placeholder="角色名称" className="mb-2" />
              <Input placeholder="角色描述（外貌、性格等）" />
            </div>
          </div>
        </Card>

        <Button variant="ghost" className="w-full border-dashed">
          + 添加更多角色
        </Button>
      </div>
    </div>
  );
};

// Step 3: Style
const StyleStep: React.FC = () => {
  const styles = [
    { id: "watercolor", label: "水彩风", preview: "🎨" },
    { id: "cartoon", label: "卡通风", preview: "🖼️" },
    { id: "sketch", label: "手绘风", preview: "✏️" },
    { id: "pixel", label: "像素风", preview: "👾" },
  ];

  const colors = [
    { id: "warm", label: "暖色调", colors: ["#FF8FAB", "#FFAB91", "#FFE066"] },
    { id: "cool", label: "冷色调", colors: ["#7DD3FC", "#7DDDB3", "#C4A8FF"] },
    {
      id: "pastel",
      label: "马卡龙",
      colors: ["#FFB8C9", "#A8EAD0", "#DBC9FF"],
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-lg font-semibold text-text-primary mb-2">
          画风选择
        </h2>
        <p className="text-sm text-text-secondary">选择绘本的艺术风格</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {styles.map((style) => (
          <button
            key={style.id}
            className="aspect-square rounded-kawaii-lg border-2 border-text-primary/10 hover:border-candy-lavender hover:bg-candy-lavender/5 transition-all duration-200 flex flex-col items-center justify-center gap-2"
          >
            <span className="text-4xl">{style.preview}</span>
            <span className="text-sm text-text-primary">{style.label}</span>
          </button>
        ))}
      </div>

      <div>
        <h3 className="font-medium text-text-primary mb-3 flex items-center gap-2">
          <Palette className="w-4 h-4" />
          色调偏好
        </h3>
        <div className="flex gap-4">
          {colors.map((color) => (
            <button
              key={color.id}
              className="flex-1 p-4 rounded-kawaii-lg border-2 border-text-primary/10 hover:border-candy-pink transition-all duration-200"
            >
              <div className="flex gap-1 mb-2">
                {color.colors.map((c, i) => (
                  <div
                    key={i}
                    className="w-6 h-6 rounded-full"
                    style={{ backgroundColor: c }}
                  />
                ))}
              </div>
              <span className="text-sm text-text-primary">{color.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

// Step 4: Preview
const PreviewStep: React.FC = () => {
  return (
    <div className="space-y-6 text-center">
      <div className="w-20 h-20 mx-auto rounded-full bg-gradient-dream flex items-center justify-center animate-gentle-wobble">
        <Sparkles className="w-10 h-10 text-white" />
      </div>

      <div>
        <h2 className="font-display text-lg font-semibold text-text-primary mb-2">
          准备就绪！
        </h2>
        <p className="text-sm text-text-secondary">
          点击"开始生成"，AI 将为你创作独一无二的绘本
        </p>
      </div>

      <Card className="text-left">
        <h3 className="font-medium text-text-primary mb-3">创作摘要</h3>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-text-secondary">主题</span>
            <span className="text-text-primary">冒险故事</span>
          </div>
          <div className="flex justify-between">
            <span className="text-text-secondary">主角</span>
            <span className="text-text-primary">小兔子</span>
          </div>
          <div className="flex justify-between">
            <span className="text-text-secondary">画风</span>
            <span className="text-text-primary">水彩风 · 暖色调</span>
          </div>
          <div className="flex justify-between">
            <span className="text-text-secondary">预计页数</span>
            <span className="text-text-primary">8-12 页</span>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default CreatePage;
