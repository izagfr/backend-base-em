function parseNumber(value) {

    if (value === undefined || value === null) {
        return value;
    }

    return Number(
        String(value).replace(",", ".")
    );

}

export default parseNumber;