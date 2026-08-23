import 'package:flutter_dotenv/flutter_dotenv.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:kiosk_app/main.dart';

void main() {
  testWidgets('Jivyya Kiosk App smoke test', (WidgetTester tester) async {
    // Initialize dotenv for testing
    dotenv.testLoad(fileInput: 'CLERK_PUBLISHABLE_KEY=pk_test_c2luZ3VsYXItYWxpZW4tNjcyOS5jbGVyay5hY2NvdW50cy5kZXYk');

    await tester.pumpWidget(const JivyyaKioskApp());
    expect(find.byType(JivyyaKioskApp), findsOneWidget);
  });
}

