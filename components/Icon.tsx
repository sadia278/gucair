const paths = {
  compass: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm3.5 5.5-2 5-5 2 2-5 5-2Z",
  book: "M12 6c-2-1.5-5-2-8-1.5v13c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5v-13c-3-.5-6 0-8 1.5Zm0 0v13",
  people: "M9 11a3.5 3.5 0 1 0 0-7 3.500 3.500 0 0 0 0 7Zm-6 9c0-3.5 2.500-6 6-6s6 2.500 6 6m1-15.500a3.500 3.500 0 0 1 0 6.500m2 3.500c2 .900 3 2.900 3 5.500",
  flask: "M9 3h6m-5 0v6l-5.500 9.500A1.700 1.700 0 0 0 6 21h12a1.700 1.700 0 0 0 1.500-2.500L14 9V3M7.500 15h9",
  data: "M12 8c4 0 7-1.100 7-2.500S16 3 12 3 5 4.100 5 5.500 8 8 12 8ZM5 5.500v13C5 19.900 8 21 12 21s7-1.100 7-2.500v-13M5 12c0 1.400 3 2.500 7 2.500s7-1.100 7-2.500",
  shield: "M12 3 5 6v5c0 5 3 8.500 7 10 4-1.500 7-5 7-10V6l-7-3Zm-3 9 2 2 4-4",
  arrow: "M5 12h14m-6-6 6 6-6 6",
  calendar: "M5 5h14v15H5V5Zm0 5h14M9 3v4m6-4v4",
};

export type IconName = keyof typeof paths;

export default function Icon({ name, className = "size-6" }: { name: IconName; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  );
}
