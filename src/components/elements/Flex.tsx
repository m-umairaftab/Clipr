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
        gap: "$MPS1$",
      },
      2: {
        gap: "$MPS$2",
      },
      3: {
        gap: "$MPS$3",
      },
      4: {
        gap: "$MPS$4",
      },
      5: {
        gap: "$MPS$5",
      },
      6: {
        gap: "$MPS$6",
      },
      7: {
        gap: "$MPS$7",
      },
      8: {
        gap: "$MPS$8",
      },
      9: {
        gap: "$MPS$9",
      },
      10: {
        gap: "$MPS$10",
      },
      12: {
        gap: "$MPS$12",
      },
      13: {
        gap: "$MPS$13",
      },
      14: {
        gap: "$MPS$14",
      },
      15: {
        gap: "$MPS$15",
      },
      16: {
        gap: "$MPS$16",
      },
      17: {
        gap: "$MPS$17",
      },
      18: {
        gap: "$MPS$18",
      },
      19: {
        gap: "$MPS$19",
      },
      20: {
        gap: "$MPS$20",
      },
      21: {
        gap: "$MPS$$21",
      },
      22: {
        gap: "$MPS$22",
      },
      25: {
        gap: "$MPS$25",
      },
      26: {
        gap: "$MPS$26",
      },
      30: {
        gap: "$MPS$30",
      },
      32: {
        gap: "$MPS$32",
      },
      40: {
        gap: "$MPS$40",
      },
    },
    gapX: {
      1: {
        columnGap: "$1",
      },
      2: {
        columnGap: "$2",
      },
      3: {
        columnGap: "$3",
      },
    },
    gapY: {
      1: {
        rowGap: "$MPS$1",
      },
      2: {
        rowGap: "$MPS$2",
      },
      3: {
        rowGap: "$MPS$3",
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
