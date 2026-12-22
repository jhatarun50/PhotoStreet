// Homepage/category process (Part 22): two tabs — Photography (the
// ship-in workflow, 5 steps) and Digital (4 steps). Photography is
// the default tab in ProcessStrip. `duration` stays null until the
// owner fills it in (chip renders only when set); `youGet` is the
// per-step "You get:" mono chip.

export type ProcessIcon =
  | 'ship'
  | 'camera'
  | 'preview'
  | 'pay'
  | 'receive'
  | 'discover'
  | 'plan'
  | 'create'
  | 'grow';

export interface ProcessStepData {
  numeral: string;
  title: string;
  /** One short line under the title. */
  line: string;
  /** Duration chip text when set; null hides the chip. */
  duration: string | null;
  /** "You get:" chip text for the step. */
  youGet: string;
  icon: ProcessIcon;
}

export interface ProcessTab {
  id: 'photography' | 'digital';
  label: string;
  steps: ProcessStepData[];
}

export const PROCESS_TABS: ProcessTab[] = [
  {
    id: 'photography',
    label: 'Photography',
    steps: [
      {
        numeral: '01',
        title: 'Ship your products',
        line: 'Ship your products to our Gurugram studio.',
        duration: null,
        youGet: 'Shipping',
        icon: 'ship',
      },
      {
        numeral: '02',
        title: 'Shoot to brief',
        line: 'We shoot to your brief.',
        duration: null,
        youGet: 'Shot angles',
        icon: 'camera',
      },
      {
        numeral: '03',
        title: 'Review previews',
        line: 'Review watermarked previews.',
        duration: null,
        youGet: 'Previews',
        icon: 'preview',
      },
      {
        numeral: '04',
        title: 'Pay and approve',
        line: 'Pay and approve.',
        duration: null,
        youGet: 'Approval',
        icon: 'pay',
      },
      {
        numeral: '05',
        title: 'Receive files',
        line: 'Receive high-res files by secure link (Drive/WeTransfer).',
        duration: null,
        youGet: 'Final files',
        icon: 'receive',
      },
    ],
  },
  {
    id: 'digital',
    label: 'Digital',
    steps: [
      {
        numeral: '01',
        title: 'Discover',
        line: 'Brief, goals and audit of what exists today.',
        duration: null,
        youGet: 'Audit notes',
        icon: 'discover',
      },
      {
        numeral: '02',
        title: 'Plan',
        line: 'Scope, pages and priorities agreed before work begins.',
        duration: null,
        youGet: 'Scope and plan',
        icon: 'plan',
      },
      {
        numeral: '03',
        title: 'Build',
        line: 'Design, shoot and build around your brand direction.',
        duration: null,
        youGet: 'Draft site',
        icon: 'create',
      },
      {
        numeral: '04',
        title: 'Grow',
        line: 'Measure, report and improve what works next.',
        duration: null,
        youGet: 'Report and next steps',
        icon: 'grow',
      },
    ],
  },
];
