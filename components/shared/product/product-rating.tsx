const ProductRating = ({ rating, count }: { rating: number; count: number }) => {
  return (
    <div className="flex items-center gap-2 text-sm" aria-label={`${rating} out of 5 stars from ${count} reviews`}>
      <span className="flex tracking-tight text-foreground" aria-hidden="true">
        {Array.from({ length: 5 }, (_, index) => {
          const fill = Math.min(1, Math.max(0, rating - index));
          const style = fill > 0 && fill < 1
            ? { backgroundImage: `linear-gradient(90deg, currentColor ${fill * 100}%, color-mix(in srgb, currentColor 25%, transparent) ${fill * 100}%)` }
            : undefined;

          return (
            <span
              key={index}
              className={fill === 0 ? "text-muted-foreground/30" : fill < 1 ? "bg-clip-text text-transparent" : "text-foreground"}
              style={style}
            >
              ★
            </span>
          );
        })}
      </span>
      <span className="text-muted-foreground">{rating} of {count} Reviews</span>
    </div>
  );
};

export default ProductRating;
