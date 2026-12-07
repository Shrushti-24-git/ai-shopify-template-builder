import {
  Alert,
  Button,
  Card,
  IconButton,
  Input,
  Select,
} from "@/components/ui";
import { TagExamples } from "./tag-examples";

const primaryColors = [
  { name: "500", value: "#F2684D", className: "bg-[#f2684d]" },
  { name: "400", value: "#FA886F", className: "bg-[#fa886f]" },
  { name: "300", value: "#F9AD9B", className: "bg-[#f9ad9b]" },
  { name: "200", value: "#FBD2C9", className: "bg-[#fbd2c9]" },
  { name: "100", value: "#FFF0EC", className: "bg-[#fff0ec]" },
];

const neutralColors = [
  { name: "900", value: "#171A22", className: "bg-[#171a22]" },
  { name: "700", value: "#39404E", className: "bg-[#39404e]" },
  { name: "500", value: "#747B89", className: "bg-[#747b89]" },
  { name: "300", value: "#CBD0D8", className: "bg-[#cbd0d8]" },
  { name: "100", value: "#F2F3F5", className: "bg-[#f2f3f5]" },
  { name: "White", value: "#FFFFFF", className: "border border-[#e9e6e4] bg-white" },
];

const semanticColors = [
  { name: "Success", value: "#25975D", className: "bg-[#25975d]" },
  { name: "Warning", value: "#E8A01C", className: "bg-[#e8a01c]" },
  { name: "Error", value: "#DF4A4A", className: "bg-[#df4a4a]" },
  { name: "Info", value: "#4285E9", className: "bg-[#4285e9]" },
  { name: "Purple", value: "#8857DD", className: "bg-[#8857dd]" },
];

const spacing = [
  { value: "4", size: "4px", unit: "0.25rem", height: "h-1" },
  { value: "8", size: "8px", unit: "0.5rem", height: "h-2" },
  { value: "12", size: "12px", unit: "0.75rem", height: "h-3" },
  { value: "16", size: "16px", unit: "1rem", height: "h-4" },
  { value: "24", size: "24px", unit: "1.5rem", height: "h-6" },
  { value: "32", size: "32px", unit: "2rem", height: "h-8" },
  { value: "48", size: "48px", unit: "3rem", height: "h-12" },
  { value: "64", size: "64px", unit: "4rem", height: "h-16" },
  { value: "96", size: "96px", unit: "6rem", height: "h-24" },
];

const radius = [
  { name: "None", value: "0px", className: "rounded-none" },
  { name: "Sm", value: "6px", className: "rounded-md" },
  { name: "Md", value: "8px", className: "rounded-lg" },
  { name: "Lg", value: "12px", className: "rounded-xl" },
  { name: "Xl", value: "16px", className: "rounded-2xl" },
  { name: "2xl", value: "20px", className: "rounded-[20px]" },
  { name: "Full", value: "9999px", className: "rounded-full" },
];

const shadows = [
  { name: "Sm", value: "0 1px 2px", className: "shadow-sm" },
  { name: "Md", value: "0 4px 12px", className: "shadow-md" },
  { name: "Lg", value: "0 12px 30px", className: "shadow-lg" },
  { name: "Xl", value: "0 20px 50px", className: "shadow-xl" },
];

function SectionTitle({
  title,
  detail,
}: {
  title: string;
  detail?: string;
}) {
  return (
    <div className="mb-5">
      <h2 className="text-sm font-semibold tracking-[-0.02em] text-neutral-900">
        {title}
      </h2>
      {detail && <p className="mt-1 text-xs text-muted">{detail}</p>}
    </div>
  );
}

function SwatchGroup({
  title,
  colors,
}: {
  title: string;
  colors: typeof primaryColors;
}) {
  return (
    <div>
      <h3 className="mb-2.5 text-[11px] font-medium text-neutral-700">{title}</h3>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(2.5rem,1fr))] gap-2 sm:gap-3">
        {colors.map((color) => (
          <div key={color.name} className="min-w-0">
            <div className={`h-9 rounded-md ${color.className}`} />
            <p className="mt-1.5 text-[10px] font-medium text-neutral-700">
              {color.name}
            </p>
            <p className="mt-0.5 truncate text-[9px] text-muted">
              {color.value}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

function BrandMark() {
  return (
    <div className="relative flex size-11 shrink-0 items-center justify-center rounded-[15px] bg-gradient-to-br from-[#fff1ec] to-[#fbd2c9]">
      <svg
        aria-hidden="true"
        viewBox="0 0 40 40"
        fill="none"
        className="size-8"
      >
        <path
          d="m20 3.5 14.3 8.25v16.5L20 36.5 5.7 28.25v-16.5L20 3.5Z"
          stroke="#ef684e"
          strokeWidth="5.5"
          strokeLinejoin="round"
        />
        <path
          d="m13.3 23.8 6.7 3.9 6.7-3.9"
          stroke="#ef684e"
          strokeWidth="5.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

function Principle({
  icon,
  title,
  description,
}: {
  icon: string;
  title: string;
  description: string;
}) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary-100 text-primary">
        <span aria-hidden="true" className="text-sm font-semibold">
          {icon}
        </span>
      </div>
      <div>
        <h3 className="text-xs font-medium text-neutral-900">{title}</h3>
        <p className="mt-0.5 text-[11px] leading-4 text-muted">{description}</p>
      </div>
    </div>
  );
}

export default function DesignSystemPage() {
  return (
    <main className="min-h-screen px-4 py-5 sm:px-7 sm:py-7 lg:px-10 lg:py-8">
      <div className="mx-auto max-w-[1440px] rounded-2xl border border-[#eeeae8] bg-white/70 p-4 shadow-sm sm:p-6 lg:p-8">
        <header className="flex items-center gap-3">
          <BrandMark />
          <div>
            <p className="text-sm font-semibold tracking-[-0.02em] text-neutral-900">
              Shopify Theme Builder
            </p>
            <p className="text-xs font-medium text-primary">Design System</p>
          </div>
        </header>

        <section className="mt-8 grid items-center gap-8 lg:mt-10 lg:grid-cols-[1.4fr_0.8fr_1fr]">
          <div className="relative py-2">
            <h1 className="text-4xl font-semibold tracking-[-0.055em] text-neutral-900 sm:text-5xl">
              Design System
            </h1>
            <p className="mt-3 max-w-lg text-sm leading-6 text-muted">
              A unified design language for building beautiful, consistent, and
              intuitive Shopify theme experiences.
            </p>
          </div>
          <div className="pointer-events-none hidden items-center justify-center lg:flex lg:translate-x-8">
            <div className="relative flex size-32 rotate-6 items-center justify-center rounded-[2rem] border border-[#f5ddd7] bg-white/70 shadow-md">
              <div className="absolute -left-7 top-4 size-28 rotate-12 rounded-[2rem] bg-gradient-to-br from-[#ffebe5] to-[#f5a894]" />
              <div className="relative">
                <BrandMark />
              </div>
            </div>
          </div>
          <Card className="p-5">
            <h2 className="mb-4 text-sm font-semibold text-neutral-900">
              Design Principles
            </h2>
            <div className="grid gap-4">
              <Principle
                icon="◉"
                title="Clarity"
                description="Clear hierarchy and visual simplicity."
              />
              <Principle
                icon="▦"
                title="Consistency"
                description="Unified components and styles."
              />
              <Principle
                icon="↻"
                title="Flexibility"
                description="Composable and theme-friendly."
              />
              <Principle
                icon="✳"
                title="Accessibility"
                description="Built with inclusivity in mind."
              />
            </div>
          </Card>
        </section>

        <section className="mt-5 grid gap-4 xl:grid-cols-[1.05fr_0.95fr_1.1fr]">
          <Card className="p-4 sm:p-5">
            <SectionTitle title="Colors" />
            <div className="grid gap-4">
              <SwatchGroup title="Primary" colors={primaryColors} />
              <SwatchGroup title="Neutrals" colors={neutralColors} />
              <SwatchGroup title="Semantic" colors={semanticColors} />
            </div>
          </Card>

          <Card className="p-4 sm:p-5">
            <SectionTitle title="Typography" />
            <div className="flex items-center gap-5 border-b border-border pb-4">
              <span className="text-6xl font-normal leading-none tracking-[-0.08em] text-neutral-900">
                Aa
              </span>
              <div className="grid gap-1 text-[10px] text-neutral-700">
                <p className="mb-0.5 text-xs font-medium text-neutral-900">
                  Inter
                </p>
                <p>Regular</p>
                <p>Medium</p>
                <p>SemiBold</p>
                <p>Bold</p>
              </div>
            </div>
            <div className="mt-3 grid grid-cols-[auto_1fr_auto_auto] items-center gap-x-3 gap-y-2.5 text-[11px]">
              {[
                ["H1", "Heading 1", "36px / 44px", "Bold"],
                ["H2", "Heading 2", "28px / 36px", "Semibold"],
                ["H3", "Heading 3", "22px / 28px", "Semibold"],
                ["H4", "Heading 4", "18px / 24px", "Medium"],
                ["", "Body Large", "16px / 24px", "Regular"],
                ["", "Body Base", "14px / 20px", "Regular"],
                ["", "Small", "12px / 16px", "Regular"],
              ].map(([level, name, size, weight]) => (
                <div key={name} className="contents">
                  <span className="font-medium text-neutral-700">{level}</span>
                  <span className="font-medium text-neutral-900">{name}</span>
                  <span className="text-muted">{size}</span>
                  <span className="text-muted">{weight}</span>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-4 sm:p-5">
            <SectionTitle title="Buttons" />
            <div className="grid gap-4">
              {(["primary", "secondary", "ghost"] as const).map((variant) => (
                <div key={variant}>
                  <p className="mb-2 text-[10px] font-medium capitalize text-neutral-700">
                    {variant}
                  </p>
                  <div className="grid grid-cols-4 gap-2">
                    <Button size="sm" variant={variant}>
                      Default
                    </Button>
                    <Button
                      size="sm"
                      variant={variant}
                      className="brightness-95"
                    >
                      Hover
                    </Button>
                    <Button
                      size="sm"
                      variant={variant}
                      className="brightness-90"
                    >
                      Pressed
                    </Button>
                    <Button size="sm" variant={variant} disabled>
                      Disabled
                    </Button>
                  </div>
                </div>
              ))}
              <div>
                <p className="mb-2 text-[10px] font-medium text-neutral-700">
                  Icon Button
                </p>
                <div className="flex flex-wrap gap-2">
                  <IconButton aria-label="Add item" className="bg-primary text-lg text-white hover:bg-primary-600">
                    +
                  </IconButton>
                  <IconButton aria-label="Add item">+</IconButton>
                  <IconButton
                    aria-label="Add item"
                    className="border-transparent bg-surface-subtle text-neutral-700"
                  >
                    +
                  </IconButton>
                  <IconButton aria-label="Open in new window">
                    <span aria-hidden="true">↗</span>
                  </IconButton>
                  <IconButton aria-label="Open in new window" disabled>
                    <span aria-hidden="true">↗</span>
                  </IconButton>
                </div>
              </div>
            </div>
          </Card>
        </section>

        <section className="mt-4 grid gap-4 lg:grid-cols-[1.3fr_0.8fr_1.2fr]">
          <Card className="p-4 sm:p-5">
            <SectionTitle title="Spacing Scale" detail="A consistent 4px base grid" />
            <div className="grid grid-cols-5 gap-x-3 gap-y-4 sm:grid-cols-9">
              {spacing.map((item) => (
                <div key={item.value} className="flex min-w-0 flex-col items-center">
                  <div
                    className={`w-full max-w-10 rounded-t-md bg-gradient-to-b from-[#fbd2c9] to-[#fff0ec] ${item.height}`}
                  />
                  <p className="mt-2 text-[10px] font-medium text-neutral-700">
                    {item.value}
                  </p>
                  <p className="mt-0.5 text-[9px] text-muted">{item.unit}</p>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-4 sm:p-5">
            <SectionTitle title="Radius (Border Radius)" />
            <div className="grid grid-cols-4 gap-x-3 gap-y-4 sm:grid-cols-7">
              {radius.map((item) => (
                <div key={item.name} className="flex flex-col items-center">
                  <div
                    className={`size-9 border border-[#d9d4d1] bg-white ${item.className}`}
                  />
                  <p className="mt-2 text-[10px] font-medium text-neutral-700">
                    {item.name}
                  </p>
                  <p className="mt-0.5 text-[9px] text-muted">{item.value}</p>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-4 sm:p-5">
            <SectionTitle title="Shadows" />
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {shadows.map((item) => (
                <div key={item.name} className="text-center">
                  <div
                    className={`h-11 rounded-lg border border-[#f3f1ef] bg-white ${item.className}`}
                  />
                  <p className="mt-2 text-[10px] font-medium text-neutral-700">
                    {item.name}
                  </p>
                  <p className="mt-0.5 text-[9px] text-muted">{item.value}</p>
                </div>
              ))}
            </div>
          </Card>
        </section>

        <section className="mt-6">
          <div className="mb-4 flex items-end justify-between gap-3 px-1">
            <div>
              <h2 className="text-sm font-semibold tracking-[-0.02em] text-neutral-900">
                Components (UI Examples)
              </h2>
              <p className="mt-1 text-xs text-muted">
                Reusable building blocks for the theme builder.
              </p>
            </div>
            <span className="hidden text-[10px] font-medium uppercase tracking-[0.12em] text-[#9a9694] sm:inline">
              Shopify Theme Builder
            </span>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-[1.1fr_1fr_0.9fr_0.95fr_1.5fr]">
            <Card className="min-w-0 p-4">
              <h3 className="mb-3 text-xs font-semibold text-neutral-900">Card</h3>
              <div className="flex items-center gap-3 rounded-lg border border-[#f0eeec] p-2.5">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-md bg-gradient-to-br from-[#efe8dc] to-[#d8c8b3]">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 40 40"
                    fill="none"
                    className="size-9"
                  >
                    <ellipse cx="20" cy="33" rx="12" ry="3" fill="#b5a38c" />
                    <path
                      d="M13 18c0-3.9 3.1-7 7-7s7 3.1 7 7l4 12H9l4-12Z"
                      fill="#c5b39a"
                    />
                    <path d="M17 11c0-2 1.3-3.5 3-3.5s3 1.5 3 3.5" stroke="#9e8c74" strokeWidth="2" />
                  </svg>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[11px] font-medium text-neutral-900">
                    Minimal Ceramic Vase
                  </p>
                  <p className="mt-0.5 text-[10px] text-muted">Home Decor</p>
                  <div className="mt-1.5 flex items-center justify-between gap-1">
                    <span className="text-[11px] font-semibold text-neutral-900">
                      $45.00
                    </span>
                    <Button size="sm" variant="secondary" className="min-h-7 px-2 text-[10px]">
                      View
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
            <Card className="min-w-0 p-4">
              <h3 className="mb-3 text-xs font-semibold text-neutral-900">Input Field</h3>
              <Input
                label="Label"
                placeholder="Enter page name"
                hint="Helper text goes here"
              />
            </Card>
            <Card className="min-w-0 p-4">
              <h3 className="mb-3 text-xs font-semibold text-neutral-900">Select</h3>
              <Select label="Choose a template" defaultValue="landing">
                <option value="landing">Landing page</option>
                <option value="product">Product page</option>
                <option value="collection">Collection page</option>
              </Select>
            </Card>
            <Card className="min-w-0 p-4">
              <h3 className="mb-3 text-xs font-semibold text-neutral-900">Tag</h3>
              <TagExamples />
            </Card>
            <Card className="min-w-0 p-4">
              <h3 className="mb-3 text-xs font-semibold text-neutral-900">Alert</h3>
              <Alert title="Theme exported successfully!">
                Your file is ready to download.
              </Alert>
            </Card>
          </div>
        </section>
      </div>
    </main>
  );
}
