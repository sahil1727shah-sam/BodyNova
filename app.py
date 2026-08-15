from flask import Flask, render_template
app = Flask(__name__)

@app.route("/")
def index():
    return render_template("index.html")

@app.route("/cardio")
def cardio():
    return render_template("cardio.html")

@app.route("/strength")
def strength():
    return render_template("strength.html")

@app.route("/military")
def military():
    return render_template("military.html")

@app.route("/yoga")
def yoga():
    return render_template("yoga.html")

@app.route("/diet")
def diet():
    return render_template("diet.html")

@app.route("/supplements")
def supplements():
    return render_template("supplements.html")

if __name__ == "__main__":
    app.run(debug=True)
