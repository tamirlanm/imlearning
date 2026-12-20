using System.Security.Cryptography;
using System.Text;
using System.Numerics;
using System.Diagnostics.Tracing;

string path = @"C:\Users\TamirlanM\Downloads\task2";
string email = "tamirlanmirgali@gmail.com";

string[] files = Directory.GetFiles(path);
if(files.Length != 256)
{
    Console.WriteLine($"Extected 256 files, found {files.Length}");
    return;
}

List<string> hashes = new List<string>();

foreach(string file in files)
{
    byte[] bytes = File.ReadAllBytes(file);

    byte[] hashBytes = SHA3_256.HashData(bytes);

    string hash = Convert.ToHexStringLower(hashBytes);

    hashes.Add(hash);
}

var sorted = hashes.OrderBy(GetSortKey);
string combined = string.Concat(sorted);

combined += email.ToLowerInvariant();

byte[] finalBytes = Encoding.UTF8.GetBytes(combined);

byte[] finalHashes = SHA3_256.HashData(finalBytes);

string res = Convert.ToHexStringLower(finalHashes);

Console.WriteLine($"Files: {files.Length}");
Console.WriteLine($"Result: {res}");
Console.WriteLine($"!task2 tamirlanmirgali@gmail.com {res}");


static BigInteger GetSortKey(string hash)
{
    BigInteger initial = 1;

    foreach(char c in hash)
    {
        int value = Convert.ToInt32(c.ToString(), 16);
        initial *= value + 1;
    }

    return initial;
}
