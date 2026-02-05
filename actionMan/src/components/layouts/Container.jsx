const Container = ({ children }) => {
  return (
    <div className="mx-auto px-4 max-w-full sm:max-w-full md:max-w-full lg:max-w-5xl">
      {children}
    </div>
  );
};

export default Container;
