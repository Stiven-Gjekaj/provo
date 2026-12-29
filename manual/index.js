// The checks that a web page cannot do. The steps are in the language files,
// below "manual.<id>.steps".
// Keep "lock" last: its steps erase the device, so all other checks and
// the report must come after it.
export default ["battery", "charging", "water", "lock"];
