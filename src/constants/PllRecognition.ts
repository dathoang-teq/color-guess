import type { PllSection } from "@/interfaces/PllRecognition";

export const PLL_RECOGNITION_TITLE = "Two-side PLL recognition";

export const PLL_RECOGNITION_SECTIONS: PllSection[] = [
  {
    title: "Aa, Ab perm",
    cases: [
      {
        title: "Case 1",
        points: [
          "a headline",
          "a pair",
          "have checkerboard pattern (4) of headlines",
        ],
      },
      {
        title: "Case 2",
        points: ["a headline", "an opposite color pair"],
      },
      {
        title: "Case 3",
        points: ["a pair", "book-ends", "an opposite color pair in the middle"],
      },
      {
        title: "Case 4",
        points: [
          "block 2x2",
          "have book-ends",
          "a or b: use opposite headlines to recognize",
        ],
      },
    ],
  },
  {
    title: "Ga, Gc",
    cases: [
      {
        title: "Case 1",
        points: ["a headline", "a pair", "no checkerboard pattern (4)"],
      },
      {
        title: "Case 2",
        points: ["a headline", "checkerboard pattern (4)", "adjacent pair"],
      },
      {
        title: "Case 3",
        points: ["a 2x1 block", "book-ends"],
      },
      {
        title: "Case 4",
        points: [
          "book-ends",
          "checkerboard pattern (3) - opposite to pair",
          "opposite color headline is a headline",
          "opposite color headline and adjacent pair are on 2 sides",
        ],
      },
    ],
  },
  {
    title: "Gb, Gd",
    cases: [
      {
        title: "Case 1",
        points: [
          "a headline",
          "checkerboard except middle corner",
          "opposite to headline is a pair",
        ],
      },
      {
        title: "Case 2",
        points: ["a headline with opposite middle color edge", "adjacent pair"],
      },
      {
        title: "Case 3",
        points: [
          "book-ends",
          "a 2x1 block connected to book-end",
          "2 adjacent pairs in the middle",
        ],
      },
      {
        title: "Case 4",
        points: [
          "book-ends",
          "2x1 pair",
          "opposite color headline is a headline",
          "opposite color headline and adjacent pair are on 2 sides",
        ],
      },
    ],
  },
  {
    title: "E perm",
    cases: [
      {
        points: ["no book-ends", "have 3 color checkerboard"],
      },
    ],
  },
  {
    title: "Y perm",
    cases: [
      {
        title: "Case 1",
        points: ["2x1 block in the middle", "same color around the block"],
      },
      {
        title: "Case 2",
        points: ["no book-ends", "have checkerboard except the middle corner"],
      },
    ],
  },
  {
    title: "V perm",
    cases: [
      {
        title: "Case 1",
        points: ["block 2x2", "no book-ends"],
      },
      {
        title: "Case 2",
        points: ["block 2x1", "and then nothing"],
      },
      {
        title: "Case 3",
        points: ["no book-ends", "checkerboard in middle (4)"],
      },
    ],
  },
  {
    title: "T perm",
    cases: [
      {
        title: "Case 1",
        points: [
          "headline",
          "a pair connected to headline",
          "the rest is same color",
        ],
      },
      {
        title: "Case 2",
        points: [
          "book-ends",
          "2x1 block connected to book-end",
          "have opposite headline",
          "the rest is opposite color",
        ],
      },
    ],
  },
];
