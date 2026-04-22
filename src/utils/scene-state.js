const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

export function computeSceneMood({
                                     isEmailActive,
                                     isPasswordActive,
                                     passwordLength,
                                     revealPassword,
                                 }) {
    if (passwordLength > 0 && revealPassword) {
        return "reveal";
    }

    if (passwordLength > 0) {
        return "covered";
    }

    if (isEmailActive || isPasswordActive) {
        return "engaged";
    }

    return "idle";
}

export function computeCharacterState({
                                          pointerX,
                                          pointerY,
                                          anchorX,
                                          anchorY,
                                          intensity = 1,
                                          isTyping = false,
                                          mood = "idle",
                                      }) {
    if (mood === "reveal") {
        return {
            faceX: -6,
            faceY: -4,
            skew: 0,
            rise: 0,
            shiftX: 0,
        };
    }

    const deltaX = pointerX - anchorX;
    const deltaY = pointerY - anchorY;

    return {
        faceX: Math.round(clamp((deltaX / 34) * intensity, -15, 15)),
        faceY: Math.round(clamp((deltaY / 30) * intensity, -10, 10)),
        skew: Math.round(clamp((-deltaX / 84) * intensity, -6, 6)),
        rise: isTyping ? Math.round(4 * intensity) : mood === "covered" ? 12 : 0,
        shiftX: isTyping ? 0 : mood === "covered" ? 14 : 0,
    };
}
