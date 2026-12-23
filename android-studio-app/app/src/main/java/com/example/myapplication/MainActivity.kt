package com.example.myapplication

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.Button
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalFocusManager
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.unit.dp
import com.example.myapplication.ui.theme.MyApplicationTheme
import java.math.MathContext

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            MyApplicationTheme {
                Surface(modifier = Modifier.fillMaxSize()) {
                    Calculator()
                }
            }
        }
    }
}

@Composable
private fun Calculator() {
    var first by rememberSaveable { mutableStateOf("") }
    var second by rememberSaveable { mutableStateOf("") }
    var result by rememberSaveable { mutableStateOf("") }
    val focusManager = LocalFocusManager.current

    Column(
        modifier = Modifier
            .fillMaxSize()
            .verticalScroll(rememberScrollState())
            .padding(horizontal = 24.dp, vertical = 32.dp),
        verticalArrangement = Arrangement.spacedBy(16.dp)
    ) {
        Text("Калькулятор", style = MaterialTheme.typography.headlineMedium)
        NumberField("Первое число", first) {
            first = it
            result = ""
        }
        NumberField("Второе число", second) {
            second = it
            result = ""
        }

        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.spacedBy(8.dp)
        ) {
            for (operation in listOf("+", "−", "×", "÷")) {
                Button(
                    modifier = Modifier.weight(1f),
                    onClick = {
                        focusManager.clearFocus()
                        result = calculate(first, second, operation)
                    }
                ) {
                    Text(operation, style = MaterialTheme.typography.titleLarge)
                }
            }
        }

        Surface(
            modifier = Modifier.fillMaxWidth(),
            shape = MaterialTheme.shapes.medium,
            color = MaterialTheme.colorScheme.surfaceVariant
        ) {
            Column(modifier = Modifier.padding(16.dp)) {
                Text("Результат", style = MaterialTheme.typography.labelLarge)
                Text(result.ifEmpty { "—" }, style = MaterialTheme.typography.headlineSmall)
            }
        }

        OutlinedButton(
            onClick = {
                first = ""
                second = ""
                result = ""
                focusManager.clearFocus()
            }
        ) {
            Text("Очистить")
        }
    }
}

@Composable
@OptIn(ExperimentalMaterial3Api::class)
private fun NumberField(label: String, value: String, onChange: (String) -> Unit) {
    OutlinedTextField(
        value = value,
        onValueChange = { if (it.length <= 32) onChange(it) },
        modifier = Modifier.fillMaxWidth(),
        label = { Text(label) },
        keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Decimal),
        singleLine = true
    )
}

private val decimalPattern = Regex("[+-]?(?:[0-9]+(?:[.,][0-9]*)?|[.,][0-9]+)")

private fun calculate(first: String, second: String, operation: String): String {
    val a = first.trim().takeIf(decimalPattern::matches)?.replace(',', '.')?.toBigDecimalOrNull()
    val b = second.trim().takeIf(decimalPattern::matches)?.replace(',', '.')?.toBigDecimalOrNull()
    if (a == null || b == null) return "Введите два числа"
    if (operation == "÷" && b.signum() == 0) return "Нельзя делить на ноль"

    val result = when (operation) {
        "+" -> a.add(b)
        "−" -> a.subtract(b)
        "×" -> a.multiply(b)
        "÷" -> a.divide(b, MathContext.DECIMAL64)
        else -> error("Unknown operation: $operation")
    }
    return result.stripTrailingZeros().toPlainString().replace('.', ',')
}
