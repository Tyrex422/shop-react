package main

import (
	"math"
	"testing"
)

func TestCalcDiscountPrice(t *testing.T) {
	cases := []struct{ price, disc, want float64 }{
		{520, 10, 468}, {990, 15, 841.5}, {450, 0, 450}, {100, 100, 0},
	}
	for _, c := range cases {
		if got := CalcDiscountPrice(c.price, c.disc); math.Abs(got-c.want) > 1e-9 {
			t.Errorf("CalcDiscountPrice(%v, %v) = %v, want %v", c.price, c.disc, got, c.want)
		}
	}
}

func TestGetProductStatus(t *testing.T) {
	cases := []struct {
		p    Product
		want string
	}{
		{Product{Stock: 0, IsAvailable: false}, "Нет в наличии"},
		{Product{Stock: 5, IsAvailable: false}, "Нет в наличии"}, // недоступен, хоть и есть на складе
		{Product{Stock: 0, IsAvailable: true}, "Нет в наличии"},
		{Product{Stock: 9, IsAvailable: true}, "Заканчивается"},
		{Product{Stock: 10, IsAvailable: true}, "В наличии"},
	}
	for _, c := range cases {
		if got := GetProductStatus(c.p); got != c.want {
			t.Errorf("GetProductStatus(%+v) = %q, want %q", c.p, got, c.want)
		}
	}
}
