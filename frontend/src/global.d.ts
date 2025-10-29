    // Memberitahu TypeScript bahwa import file .css adalah valid
    declare module '*.css' {
      const content: { [className: string]: string };
      export default content;
    }