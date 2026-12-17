// Package main — две функции магазина из src/lib/shop.js, переписанные на Go.
package main

import "fmt"

// lowStockLimit — порог «Заканчивается» (LOW_STOCK_LIMIT в JS).
const lowStockLimit = 10

// Product — книга. Поля соответствуют объектам из массива products.
type Product struct {
	Name        string
	Price       float64 // цена без скидки, ₽
	Discount    float64 // скидка, %
	Stock       int
	IsAvailable bool
}

// CalcDiscountPrice возвращает цену со скидкой: price - price*discountPercent/100.
func CalcDiscountPrice(price, discountPercent float64) float64 {
	discountValue := price * discountPercent / 100
	return price - discountValue
}

// GetProductStatus возвращает статус наличия: «Нет в наличии», «Заканчивается» или «В наличии».
func GetProductStatus(p Product) string {
	if !p.IsAvailable || p.Stock <= 0 {
		return "Нет в наличии"
	}
	if p.Stock < lowStockLimit {
		return "Заканчивается"
	}
	return "В наличии"
}

func main() {
	books := []Product{
		{"Мастер и Маргарита", 520, 10, 15, true},
		{"Война и мир", 990, 15, 8, true},
		{"Думай медленно… решай быстро", 640, 0, 0, false},
	}
	for _, b := range books {
		fmt.Printf("%-30s %8.2f ₽  %s\n", b.Name, CalcDiscountPrice(b.Price, b.Discount), GetProductStatus(b))
	}
}
