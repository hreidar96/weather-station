const weatherCodeToString: {
  [key: number]: {
    icon: string;
    label: string;
  };
} = {
  0: {
    icon: "c01d",
    label: "Heiðskírt",
  },
  1: {
    icon: "c02d",
    label: "Léttskýjað",
  },
  2: {
    icon: "c03d",
    label: "Hálfskýjað",
  },
  3: {
    icon: "c04d",
    label: "Alskýjað",
  },

  45: {
    icon: "s05d",
    label: "Þoka",
  },
  48: {
    icon: "s05d",
    label: "Hrímþoka",
  },
  51: {
    icon: "d01d",
    label: "Súld",
  },
  53: {
    icon: "d01d",
    label: "Súld",
  },
  55: {
    icon: "d01d",
    label: "Súld",
  },
  56: {
    icon: "d01d",
    label: "Frostsúld",
  },
  57: {
    icon: "d01d",
    label: "Frostsúld",
  },
  61: {
    icon: "r01d",
    label: "Rigning",
  },
  63: {
    icon: "r01d",
    label: "Rigning",
  },
  65: {
    icon: "r01d",
    label: "Rigning",
  },
  66: {
    icon: "f01d",
    label: "Frostrigning",
  },
  67: {
    icon: "f01d",
    label: "Frostrigning",
  },
  71: {
    icon: "s02d",
    label: "Snjókoma",
  },
  73: {
    icon: "s02d",
    label: "Snjókoma",
  },
  75: {
    icon: "s02d",
    label: "Snjókoma",
  },
  77: {
    icon: "s02d",
    label: "Kornsnjór",
  },
  80: {
    icon: "r02d",
    label: "Skúrir",
  },
  81: {
    icon: "r02d",
    label: "Skúrir",
  },
  82: {
    icon: "r02d",
    label: "Skúrir",
  },
  85: {
    icon: "s01d",
    label: "Él",
  },
  86: {
    icon: "s01d",
    label: "Él",
  },
  95: {
    icon: "t04d",
    label: "Þrumuveður",
  },
  96: {
    icon: "t04d",
    label: "Þrumuveður",
  },
  99: {
    icon: "t04d",
    label: "Þrumuveður",
  },
};

export default weatherCodeToString;