import IconTextButton from "@/app/_components/ui/IconTextButton";

function GetAddressBtn({ setPosition }) {
  function getUserLocation() {
    if (!navigator.geolocation) {
      throw new Error("Unable to get user location");
    }

    navigator.geolocation.getCurrentPosition((position) => {
      const { latitude: lat, longitude: lng } = position.coords;

      setPosition({ lat, lng });
    });
  }

  return (
    <IconTextButton
      text={"Use my current location"}
      iconName={"mapPin"}
      onClick={() => getUserLocation()}
    />
  );
}

export default GetAddressBtn;
