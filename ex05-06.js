let name = "";
let age = 0;

while (true) {

    console.log("1. Nhập tên người dùng");
    console.log("2. Nhập tuổi người dùng");
    console.log("3. In tên và tuổi");
    console.log("4. In bảng cửu chương");
    console.log("5. Kiểm tra số chẵn lẻ");
    console.log("6. Tính tổng từ 1 đến N");
    console.log("7. In dãy số");
    console.log("8. Kiểm tra số nguyên tố");
    console.log("9. Đảo ngược chuỗi");
    console.log("10. Thoát");

    let choice = prompt("Nhập lựa chọn:");

    if (choice == 1) {

        name = prompt("Nhập tên:");

    }

    else if (choice == 2) {

        age = prompt("Nhập tuổi:");

    }

    else if (choice == 3) {

        console.log("Tên:", name);
        console.log("Tuổi:", age);

    }

    else if (choice == 4) {

        let n = prompt("Nhập số:");

        for (let i = 1; i <= 10; i++) {
            console.log(n + " x " + i + " = " + (n * i));
        }

    }

    else if (choice == 5) {

        let num = prompt("Nhập số:");

        if (num % 2 == 0) {
            console.log("Số chẵn");
        } else {
            console.log("Số lẻ");
        }

    }

    else if (choice == 6) {
        let n = prompt("Nhập N:");
        let sum = 0;
        for (let i = 1; i <= n; i++) {
            sum += i; // i =1 ==> sum = 0 + 1 , i =2 ==> sum = 1 +2 .....
        }
        console.log("Tổng:", sum);

    }

    else if (choice == 7) {

        let arr = prompt("Nhập dãy số (cách nhau bằng dấu ,)");
        let numbers = arr.split(","); //文字列を配列に分割する
        for (let i = 0; i < numbers.length; i++) {
            console.log(numbers[i]);
        }

    }

    else if (choice == 8) {

        let num = prompt("Nhập số:");
        let prime = true;

        for (let i = 2; i <= Math.sqrt(num); i++) {
            if (num % i == 0) {
                prime = false;
                break;
            }
        }

        if (prime && num > 1) {
            console.log("Là số nguyên tố");
        } else {
            console.log("Không phải số nguyên tố");
        }

    }

    else if (choice == 9) {

        let text = prompt("Nhập chuỗi:");
        let reversed = text.split("").reverse().join("");

        console.log(reversed);

    }

    else if (choice == 10) {

        console.log("Thoát chương trình");
        break;

    }

}