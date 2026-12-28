// The guided path uses this order.
// To add a test, add its file, one import, and one item in the list.
import screen from "./screen.js";
import touch from "./touch.js";
import keyboard from "./keyboard.js";
import speakers from "./speakers.js";
import microphone from "./microphone.js";
import cameras from "./cameras.js";

export default [screen, touch, keyboard, speakers, microphone, cameras];
