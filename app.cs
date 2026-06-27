using System;
using System.Linq;

abstract class GeometricFigure
{
    public abstract double GetArea();
    public abstract double GetPerimeter();
}

class Triangle : GeometricFigure
{
    public double A { get; set; }
    public double B { get; set; }
    public double C { get; set; }

    public Triangle(double a, double b, double c)
    {
        A = a;
        B = b;
        C = c;
    }

    public override double GetArea()
    {
        double p = GetPerimeter() / 2;
        return Math.Sqrt(p * (p - A) * (p - B) * (p - C));
    }

    public override double GetPerimeter() => A + B + C;
}

class Square : GeometricFigure
{
    public double Side { get; set; }

    public Square(double side)
    {
        Side = side;
    }

    public override double GetArea() => Side * Side;
    public override double GetPerimeter() => 4 * Side;
}

class Rhombus : GeometricFigure
{
    public double Side { get; set; }
    public double D1 { get; set; }
    public double D2 { get; set; }

    public Rhombus(double side, double d1, double d2)
    {
        Side = side;
        D1 = d1;
        D2 = d2;
    }

    public override double GetArea() => (D1 * D2) / 2;
    public override double GetPerimeter() => 4 * Side;
}

class Rectangle : GeometricFigure
{
    public double Width { get; set; }
    public double Height { get; set; }

    public Rectangle(double width, double height)
    {
        Width = width;
        Height = height;
    }

    public override double GetArea() => Width * Height;
    public override double GetPerimeter() => 2 * (Width + Height);
}

class Parallelogram : GeometricFigure
{
    public double BaseSide { get; set; }
    public double Side { get; set; }
    public double Height { get; set; }

    public Parallelogram(double baseSide, double side, double height)
    {
        BaseSide = baseSide;
        Side = side;
        Height = height;
    }

    public override double GetArea() => BaseSide * Height;
    public override double GetPerimeter() => 2 * (BaseSide + Side);
}

class Trapezoid : GeometricFigure
{
    public double A { get; set; }
    public double B { get; set; }
    public double C { get; set; }
    public double D { get; set; }
    public double Height { get; set; }

    public Trapezoid(double a, double b, double c, double d, double height)
    {
        A = a;
        B = b;
        C = c;
        D = d;
        Height = height;
    }

    public override double GetArea() => ((A + B) / 2) * Height;
    public override double GetPerimeter() => A + B + C + D;
}

class Circle : GeometricFigure
{
    public double Radius { get; set; }

    public Circle(double radius)
    {
        Radius = radius;
    }

    public override double GetArea() => Math.PI * Radius * Radius;
    public override double GetPerimeter() => 2 * Math.PI * Radius;
}

class Ellipse : GeometricFigure
{
    public double A { get; set; }
    public double B { get; set; }

    public Ellipse(double a, double b)
    {
        A = a;
        B = b;
    }

    public override double GetArea() => Math.PI * A * B;
    public override double GetPerimeter() => 2 * Math.PI * Math.Sqrt((A * A + B * B) / 2);
}

class CompositeFigure
{
    public GeometricFigure[] Figures { get; set; }

    public CompositeFigure(params GeometricFigure[] figures)
    {
        Figures = figures;
    }

    public double GetTotalArea()
    {
        return Figures.Sum(f => f.GetArea());
    }

    public double GetTotalPerimeter()
    {
        return Figures.Sum(f => f.GetPerimeter());
    }
}
