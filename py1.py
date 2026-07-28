import subprocess
ADB = ADB = r"C:\Users\gorir\Downloads\platform-tools-latest-windows\platform-tools\adb.exe"
def get_prop(prop):
    try:
        result = subprocess.run(
            [ADB, "shell", "getprop", prop],
            capture_output=True,
            text=True,
            check=True
        )
        return result.stdout.strip()
    except FileNotFoundError:
        return "ADB not found. Check the ADB path."
    except Exception as e:
        return f"Error: {e}"

print("=" * 55)
print("             ANDROID DEVICE INFORMATION")
print("=" * 55)

print(f"Device Name      : {get_prop('ro.product.device')}")
print(f"Manufacturer     : {get_prop('ro.product.manufacturer')}")
print(f"Model            : {get_prop('ro.product.model')}")
print(f"Product Name     : {get_prop('ro.product.name')}")
print(f"Brand            : {get_prop('ro.product.brand')}")
print(f"Hardware         : {get_prop('ro.hardware')}")
print(f"Android Version  : {get_prop('ro.build.version.release')}")
print(f"API Level        : {get_prop('ro.build.version.sdk')}")

print("=" * 55)