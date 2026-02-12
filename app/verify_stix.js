require('@babel/register');
const malware = require('./src/definition-adapters/Malware.js').default;

console.log("Checking Malware properties...");
if (malware.properties.is_family) {
    console.log("SUCCESS: is_family property found!");
    console.log("is_family description:", malware.properties.is_family.description);
} else {
    console.error("FAILURE: is_family property NOT found!");
    process.exit(1);
}

const indicator = require('./src/definition-adapters/Indicator.js').default;
console.log("Checking Indicator properties...");
// Check a date field
const validFrom = indicator.properties.valid_from;
if (validFrom && validFrom.type === 'dts') {
    console.log("SUCCESS: valid_from property found and type is dts");
    // Instantiate to check default value if possible, but Base.js sets defaults in constructor
    // We are looking at the singleton instance which is already constructed
    console.log("Default value for valid_from:", validFrom.value);
    if (validFrom.value.endsWith('Z')) {
        console.log("SUCCESS: Date format ends with Z (UTC)");
    } else {
        console.error("FAILURE: Date format does not end with Z");
        process.exit(1);
    }

} else {
    console.error("FAILURE: valid_from property NOT found or incorrect type");
    process.exit(1);
}
