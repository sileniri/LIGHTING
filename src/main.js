// import colorTemperature2rgb from "color-temperature";
import kelvinToRGB from "kelvin-to-rgb";

const tempIn = document.querySelector("#temp");
const tempDis = document.querySelector("label[for=temp]");
const toFullscreen = document.querySelector("#fullscreen");

const updateTemp = (evt) => {
    const temp = evt.target.value;

    tempDis.innerText = `${temp}K`;

    document.body.style = `--clr: rgb(${kelvinToRGB(temp)})`;
};

tempIn.addEventListener("input", updateTemp);

const fullscreen = () => {
    document.querySelector("#color").requestFullscreen();
};

toFullscreen.addEventListener("click", fullscreen);

// var rgb = ct.colorTemperature2rgb(1850);

// var red = rgb.red;
// var green = rgb.green;
// var blue = rgb.blue;
