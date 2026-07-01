import FishAnimation from "./FishAnimation";
import BubbleAnimation from "./BubbleAnimation";

const SeaBackground =
  ({ children }) => {
    return (
      <div className="ocean">
        <FishAnimation />
        <BubbleAnimation />

        <div className="coral">
          🪸 🐚 🪸
        </div>

        {children}
      </div>
    );
  };

export default SeaBackground;