import 'dart:convert';
import 'dart:io';

import 'package:flutter/material.dart';
import 'package:webview_flutter/webview_flutter.dart';
import 'package:webview_flutter_android/webview_flutter_android.dart';

import '../config/abha_config.dart';
import '../theme/app_theme.dart';

/// Fullscreen WebView that runs the Eka Care ABHA login widget and returns the
/// captured ABHA profile (as a JSON string) via a JavaScript channel.
class AbhaWebViewDialog extends StatefulWidget {
  const AbhaWebViewDialog({super.key});

  @override
  State<AbhaWebViewDialog> createState() => _AbhaWebViewDialogState();
}

class _AbhaWebViewDialogState extends State<AbhaWebViewDialog> {
  late final WebViewController _controller;
  bool _isLoading = true;
  double _progress = 0.0;
  bool _didInit = false;
  String? _errorMessage;

  @override
  void initState() {
    super.initState();

    _controller = WebViewController()
      ..setJavaScriptMode(JavaScriptMode.unrestricted)
      ..setBackgroundColor(Colors.white)
      ..addJavaScriptChannel(
        'AbhaBridge',
        onMessageReceived: (JavaScriptMessage message) => _handleBridgeMessage(
          message.message,
        ),
      )
      ..setNavigationDelegate(
        NavigationDelegate(
          onProgress: (progress) {
            if (mounted) {
              setState(() {
                _progress = progress / 100.0;
                _isLoading = progress < 100;
              });
            }
          },
          onPageFinished: (_) {
            if (mounted) {
              setState(() => _isLoading = false);
            }
            _initWidget();
          },
          onWebResourceError: (error) {
            if (error.errorCode != -1 &&
                !error.description.contains('net::ERR_ABORTED') &&
                mounted) {
              setState(() => _errorMessage = error.description);
            }
          },
        ),
      )
      ..loadFlutterAsset('assets/abha/abha_login.html');
  }

  void _initWidget() {
    if (_didInit) return;
    _didInit = true;

    final config = jsonEncode({
      'clientId': AbhaConfig.clientId,
      'env': AbhaConfig.env,
      'flow': 'login',
    });

    _controller.runJavaScript('initJivyyaAbha($config);');
  }

  void _handleBridgeMessage(String rawMessage) {
    if (!mounted) return;

    try {
      final decoded = jsonDecode(rawMessage);
      if (decoded is Map<String, dynamic>) {
        final type = decoded['type'];
        if (type == 'success') {
          Navigator.of(context).pop(jsonEncode(decoded['data']));
        } else if (type == 'error') {
          final errText = decoded['message']?.toString();
          setState(() => _errorMessage = errText);
        } else if (type == 'close') {
          Navigator.of(context).pop(null);
        }
      }
    } catch (_) {}
  }

  @override
  Widget build(BuildContext context) {
    return Dialog.fullscreen(
      child: Scaffold(
        backgroundColor: Colors.white,
        appBar: AppBar(
          elevation: 0,
          backgroundColor: Colors.white,
          foregroundColor: AppTheme.textPrimary,
          leading: IconButton(
            icon: const Icon(Icons.close_rounded),
            onPressed: () => Navigator.of(context).pop(null),
          ),
          title: const Text(
            'Sign in with ABHA',
            style: TextStyle(fontSize: 16, fontWeight: FontWeight.w700),
          ),
          bottom: _isLoading
              ? PreferredSize(
                  preferredSize: const Size.fromHeight(2),
                  child: LinearProgressIndicator(
                    value: _progress > 0 ? _progress : null,
                    backgroundColor: AppTheme.primaryLight,
                    valueColor: const AlwaysStoppedAnimation<Color>(
                      AppTheme.primarySky,
                    ),
                  ),
                )
              : null,
        ),
        body: _errorMessage != null
            ? Center(
                child: Padding(
                  padding: const EdgeInsets.all(24),
                  child: Column(
                    mainAxisAlignment: MainAxisAlignment.center,
                    children: [
                      const Icon(
                        Icons.error_outline_rounded,
                        size: 48,
                        color: AppTheme.errorRed,
                      ),
                      const SizedBox(height: 16),
                      const Text(
                        'ABHA Authentication Failed to Load',
                        style: TextStyle(
                          fontSize: 16,
                          fontWeight: FontWeight.w700,
                        ),
                      ),
                      const SizedBox(height: 8),
                      Text(
                        _errorMessage!,
                        textAlign: TextAlign.center,
                        style: const TextStyle(
                          fontSize: 13,
                          color: AppTheme.textSecondary,
                        ),
                      ),
                      const SizedBox(height: 20),
                      ElevatedButton(
                        onPressed: () {
                          setState(() {
                            _errorMessage = null;
                            _isLoading = true;
                            _didInit = false;
                          });
                          _controller.loadFlutterAsset(
                            'assets/abha/abha_login.html',
                          );
                        },
                        child: const Text('Try Again'),
                      ),
                    ],
                  ),
                ),
              )
            : _buildWebView(),
      ),
    );
  }

  /// On some Android devices/WebView builds, heavy JS-driven content (like
  /// the Eka Care ABHA widget) can repaint to a solid black frame after a
  /// navigation such as OTP submission when using the default
  /// SurfaceTexture-based WebView rendering. Hybrid composition renders the
  /// WebView as a regular platform view instead, which avoids that black
  /// screen at a small performance cost.
  Widget _buildWebView() {
    final platform = _controller.platform;
    if (Platform.isAndroid && platform is AndroidWebViewController) {
      return WebViewWidget.fromPlatformCreationParams(
        params: AndroidWebViewWidgetCreationParams(
          controller: platform,
          displayWithHybridComposition: true,
        ),
      );
    }
    return WebViewWidget(controller: _controller);
  }
}