//Simple Interest



function simpleInterest(P, r, t) {
    const I = (P * r * t) / 100;
    const A = P + I;
    return { interest: I, amount: A };
}


 //Compound Interest




function compoundInterest(P, r, t) {
    const A = P * Math.pow((1 + r), t);
    return A;
}


// Distance Between Two Points



function distance(x1, y1, x2, y2) {
    return Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2));
}




//4. Find New Coordinates After Moving a Distance at an Angle




function newCoordinates(x, y, d, angleDeg) {
    const angleRad = angleDeg * Math.PI / 180;
    const newX = x + d * Math.cos(angleRad);
    const newY = y + d * Math.sin(angleRad);
    return { x: newX, y: newY };
}




