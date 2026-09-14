import 'dart:io';

import 'package:flutter/material.dart';
import 'package:webview_flutter/webview_flutter.dart';
import 'package:webview_flutter_android/webview_flutter_android.dart';
import '../theme/app_theme.dart';

/// Modal WebView Dialog to handle OAuth SSO authentication (e.g. Google Sign-In)
/// with a proper browser User-Agent so Google allows the authentication flow.
class OAuthWebViewDialog extends StatefulWidget {
  final Uri initialUrl;
  final String title;

  const OAuthWebViewDialog({
    super.key,
    required this.initialUrl,
    this.title = 'Sign in with Google',
  });

  @override
  State<OAuthWebViewDialog> createState() => _OAuthWebViewDialogState();
}

class _OAuthWebViewDialogState extends State<OAuthWebViewDialog> {
  late final WebViewController _controller;
  bool _isLoading = true;
  double _progress = 0.0;
  String? _errorMessage;

  @override
  void initState() {
    super.initState();

    _controller = WebViewController()
      ..setJavaScriptMode(JavaScriptMode.unrestricted)
      ..setBackgroundColor(Colors.white)
      ..setUserAgent(
        'Mozilla/5.0 (Linux; Android 13; Mobile) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128.0.0.0 Mobile Safari/537.36',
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
          onPageStarted: (url) {
            _checkRedirect(url);
          },
          onPageFinished: (url) {
            if (mounted) {
              setState(() => _isLoading = false);
            }
            _checkRedirect(url);
          },
          onWebResourceError: (error) {
            if (error.errorCode != -1 && !error.description.contains('net::ERR_ABORTED')) {
              if (mounted) {
                setState(() {
                  _errorMessage = error.description;
                });
              }
            }
          },
          onNavigationRequest: (NavigationRequest request) {
            final url = request.url;
            if (_isCallbackUrl(url)) {
              if (mounted) {
                Navigator.of(context).pop(url);
              }
              return NavigationDecision.prevent;
            }
            return NavigationDecision.navigate;
          },
        ),
      )
      ..loadRequest(widget.initialUrl);
  }

  bool _isCallbackUrl(String url) {
    return url.startsWith('clerk://') ||
        url.startsWith('jivyya://') ||
        url.contains('rotating_token_nonce') ||
        url.contains('/oauth_callback') ||
        url.contains('oauth/callback') ||
        url.contains('__clerk_status');
  }

  void _checkRedirect(String url) {
    if (_isCallbackUrl(url) && mounted) {
      Navigator.of(context).pop(url);
    }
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
          title: Row(
            children: [
              Container(
                width: 24,
                height: 24,
                decoration: const BoxDecoration(shape: BoxShape.circle),
                child: Image.asset(
                  'assets/images/icon.png',
                  errorBuilder: (_, __, ___) => const Icon(
                    Icons.account_circle,
                    size: 20,
                    color: AppTheme.primarySky,
                  ),
                ),
              ),
              const SizedBox(width: 10),
              Text(
                widget.title,
                style: const TextStyle(
                  fontSize: 16,
                  fontWeight: FontWeight.w700,
                ),
              ),
            ],
          ),
          bottom: _isLoading
              ? PreferredSize(
                  preferredSize: const Size.fromHeight(2),
                  child: LinearProgressIndicator(
                    value: _progress > 0 ? _progress : null,
                    backgroundColor: AppTheme.primaryLight,
                    valueColor: const AlwaysStoppedAnimation<Color>(AppTheme.primarySky),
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
                      const Icon(Icons.error_outline_rounded, size: 48, color: AppTheme.errorRed),
                      const SizedBox(height: 16),
                      const Text(
                        'Authentication Failed to Load',
                        style: TextStyle(fontSize: 16, fontWeight: FontWeight.w700),
                      ),
                      const SizedBox(height: 8),
                      Text(
                        _errorMessage!,
                        textAlign: TextAlign.center,
                        style: const TextStyle(fontSize: 13, color: AppTheme.textSecondary),
                      ),
                      const SizedBox(height: 20),
                      ElevatedButton(
                        onPressed: () {
                          setState(() {
                            _errorMessage = null;
                            _isLoading = true;
                          });
                          _controller.loadRequest(widget.initialUrl);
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

  /// On some Android devices/WebView builds, a solid black frame can be
  /// rendered instead of page content (particularly right after a
  /// navigation/redirect, e.g. following an OTP/SSO submission) when using
  /// the default SurfaceTexture-based WebView rendering. Hybrid composition
  /// renders the WebView as a regular platform view instead, avoiding that
  /// black screen at a small performance cost.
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
