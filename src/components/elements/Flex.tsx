import { styled } from "@/theme";

export const Flex = styled("div", {
  display: "flex",
  variants: {
    direction: {
      row: {
        flexDirection: "row",
      },
      column: {
        flexDirection: "column",
      },
      rowReverse: {
        flexDirection: "row-reverse",
      },
      columnReverse: {
        flexDirection: "column-reverse",
      },
    },
    align: {
      start: {
        alignItems: "flex-start",
      },
      center: {
        alignItems: "center",
      },
      end: {
        alignItems: "flex-end",
      },
      stretch: {
        alignItems: "stretch",
      },
      baseline: {
        alignItems: "baseline",
      },
    },
    justify: {
      start: {
        justifyContent: "flex-start",
      },
      center: {
        justifyContent: "center",
      },
      end: {
        justifyContent: "flex-end",
      },
      between: {
        justifyContent: "space-between",
      },
      around: {
        justifyContent: "space-around",
      },
    },
    wrap: {
      noWrap: {
        flexWrap: "nowrap",
      },
      wrap: {
        flexWrap: "wrap",
      },
      wrapReverse: {
        flexWrap: "wrap-reverse",
      },
    },
    gap: {
      1: {
        gap: "$px1$",
      },
      2: {
        gap: "$px$2",
      },
      3: {
        gap: "$px$3",
      },
      4: {
        gap: "$px$4",
      },
      5: {
        gap: "$px$5",
      },
      6: {
        gap: "$px$6",
      },
      7: {
        gap: "$px$7",
      },
      8: {
        gap: "$px$8",
      },
      9: {
        gap: "$px$9",
      },
      10: {
        gap: "$px$10",
      },
      12: {
        gap: "$px$12",
      },
      13: {
        gap: "$px$13",
      },
      14: {
        gap: "$px$14",
      },
      15: {
        gap: "$px$15",
      },
      16: {
        gap: "$px$16",
      },
      17: {
        gap: "$px$17",
      },
      18: {
        gap: "$px$18",
      },
      19: {
        gap: "$px$19",
      },
      20: {
        gap: "$px$20",
      },
      21: {
        gap: "$px$21",
      },
      22: {
        gap: "$px$22",
      },
      25: {
        gap: "$px$25",
      },
      26: {
        gap: "$px$26",
      },
      30: {
        gap: "$px$30",
      },
      32: {
        gap: "$px$32",
      },
      40: {
        gap: "$px$40",
      },
    },
    gapX: {
      1: {
        columnGap: "$px$1",
      },
      2: {
        columnGap: "$px$2",
      },
      3: {
        columnGap: "$px$3",
      },
    },
    gapY: {
      1: {
        rowGap: "$px$1",
      },
      2: {
        rowGap: "$px$2",
      },
      3: {
        rowGap: "$px$3",
      },
    },
    flex: {
      1: {
        flex: 1,
      },
      2: {
        flex: 2,
      },
      3: {
        flex: 3,
      },
      4: {
        flex: 4,
      },
      5: {
        flex: 5,
      },
      6: {
        flex: 6,
      },
    },
  },
  defaultVariants: {
    direction: "row",
    align: "stretch",
    justify: "start",
    wrap: "noWrap",
  },
});
