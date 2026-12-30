// The checks that a web page cannot do. The steps are in the language files,
// below "manual.<id>.steps".
// Keep "lock" last: its steps erase the device, so all other checks must come
// before it and only the report comes after it.
export default ["battery", "charging", "water", "lock"];
