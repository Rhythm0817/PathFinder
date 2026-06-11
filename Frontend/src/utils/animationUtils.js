export function getSpeedDelay(speed) {

  switch (speed) {

    case "slow":
      return 40;

    case "medium":
      return 20;

    case "fast":
      return 5;

    default:
      return 20;
  }
}