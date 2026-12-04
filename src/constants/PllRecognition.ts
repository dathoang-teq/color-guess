import type { PllSection } from "@/interfaces/PllRecognition";

export const PLL_RECOGNITION_TITLE = "Two-side PLL recognition";

export const PLL_RECOGNITION_SECTIONS: PllSection[] = [
  {
    title: "Aa, Ab perm",
    cases: [
      {
        title: "Case 1",
        points: ["'a headline' with checkerboard pattern (4)", "a pair"],
      },
      {
        title: "Case 2",
        points: ["a headline", "an opposite color pair"],
      },
      {
        title: "Case 3",
        points: [
          "'book-ends' with connected pair",
          "a pair have opposite color in the middle",
        ],
      },
      {
        title: "Case 4",
        points: [
          "book-ends",
          "block 2x2",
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
        points: ["a headline", "a pair", "NO checkerboard pattern (4)"],
      },
      {
        title: "Case 2",
        points: ["a headline", "checkerboard pattern (4)", "adjacent pair"],
      },
      {
        title: "Case 3",
        points: ["book-ends", "2x1 block"],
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
    title: "Gb, Gd perm",
    cases: [
      {
        title: "Case 1",
        points: [
          "'headline' with opposite color in the middle",
          "checkerboard except one in the middle corner",
          "opposite to headline is a pair",
          "'the main pair' is close to pair that have opposite color",
        ],
      },
      {
        title: "Case 2",
        points: [
          "'headline' with opposite middle color edge",
          "adjacent pair",
          "'the main pair' is close to pair that have opposite color",
        ],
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
        ],
      },
    ],
  },
  {
    title: "R perm",
    cases: [
      {
        title: "Case 1",
        points: [
          "'headline' with connect 2x1 pair",
          "other edge and corner is different color",
        ],
      },
      {
        title: "Case 2",
        points: [
          "'headline' with opposite middle color edge",
          "5 sticker checker board pattern",
        ],
      },
      {
        title: "Case 3",
        points: [
          "book-ends",
          "checkerboard pattern (3) connect to reverse headline",
        ],
      },
      {
        title: "Case 4",
        points: [
          "book-ends with 2x1 pair connected",
          "other pair are adjacent",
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
        points: ["block 2x1", "and then nothing (no headline and book-ends)"],
      },
      {
        title: "Case 3",
        points: ["no book-ends", "2x2 block checkerboard in middle (4)"],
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
