
import fs from 'fs';
import path from 'path';
import { parse } from 'csv-parse';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const CSV_PATH = path.join(__dirname, '../products.csv');

async function importProducts() {
    console.log(`Reading CSV from: ${CSV_PATH}`);

    const records = [];
    const parser = fs
        .createReadStream(CSV_PATH)
        .pipe(parse({
            columns: true,
            skip_empty_lines: true
        }));

    for await (const record of parser) {
        records.push(record);
    }

    console.log(`Found ${records.length} records. Starting import...`);

    for (const record of records) {
        // Map CSV fields to Prisma model
        const name = record['名稱'];
        if (!name) continue;

        const sku = record['貨號'] || null;
        const description = record['描述'] || record['簡短內容說明'] || '';

        // Price cleaning
        let price = 0;
        if (record['原價']) {
            price = parseFloat(record['原價'].replace(/,/g, ''));
        } else if (record['特價']) {
            price = parseFloat(record['特價'].replace(/,/g, ''));
        }

        let salePrice = null;
        if (record['特價']) {
            salePrice = parseFloat(record['特價'].replace(/,/g, ''));
        }

        // Category
        const category = record['分類'] || null;

        // Images: Split by comma and clean whitespace
        const imagesRaw = record['圖片'] || '';
        const images = imagesRaw.split(',').map((url: string) => url.trim()).filter((url: string) => url.length > 0);

        try {
            await prisma.product.upsert({
                where: { sku: sku || `Name-${name}` }, // Use SKU if available, else fallback to Name-based ID (risky but functional for this data)
                update: {
                    name,
                    description,
                    price,
                    salePrice,
                    category,
                    images: JSON.stringify(images),
                    updatedAt: new Date()
                },
                create: {
                    sku: sku || `Name-${name}`,
                    name,
                    description,
                    price,
                    salePrice,
                    category,
                    images: JSON.stringify(images),
                    published: record['已發佈'] === '1' ? true : false
                }
            });
            console.log(`Imported: ${name}`);
        } catch (e) {
            console.error(`Error importing ${name}:`, e);
        }
    }

    console.log('Product import completed!');
}

importProducts()
    .catch(e => console.error(e))
    .finally(async () => {
        await prisma.$disconnect();
    });
