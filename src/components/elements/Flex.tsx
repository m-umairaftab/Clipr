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
        gap: "$rem1$",
      },
      2: {
        gap: "$rem$2",
      },
      3: {
        gap: "$rem$3",
      },
      4: {
        gap: "$rem$4",
      },
      5: {
        gap: "$rem$5",
      },
      6: {
        gap: "$rem$6",
      },
      7: {
        gap: "$rem$7",
      },
      8: {
        gap: "$rem$8",
      },
      9: {
        gap: "$rem$9",
      },
      10: {
        gap: "$rem$10",
      },
      12: {
        gap: "$rem$12",
      },
      13: {
        gap: "$rem$13",
      },
      14: {
        gap: "$rem$14",
      },
      15: {
        gap: "$rem$15",
      },
      16: {
        gap: "$rem$16",
      },
      17: {
        gap: "$rem$17",
      },
      18: {
        gap: "$rem$18",
      },
      19: {
        gap: "$rem$19",
      },
      20: {
        gap: "$rem$20",
      },
      21: {
        gap: "$rem$21",
      },
      22: {
        gap: "$rem$22",
      },
      25: {
        gap: "$rem$25",
      },
      26: {
        gap: "$rem$26",
      },
      30: {
        gap: "$rem$30",
      },
      32: {
        gap: "$rem$32",
      },
      40: {
        gap: "$rem$40",
      },
    },
    gapX: {
      1: {
        columnGap: "$rem$1",
      },
      2: {
        columnGap: "$rem$2",
      },
      3: {
        columnGap: "$rem$3",
      },
    },
    gapY: {
      1: {
        rowGap: "$rem$1",
      },
      2: {
        rowGap: "$rem$2",
      },
      3: {
        rowGap: "$rem$3",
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
