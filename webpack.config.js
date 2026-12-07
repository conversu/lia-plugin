const path = require('path');
const TerserPlugin = require('terser-webpack-plugin');
const Dotenv = require('dotenv-webpack');

module.exports = (env, argv) => {

    return {
        entry: './src/index.tsx',
        output: {
            path: path.join(__dirname, 'dist'),
            filename: env.production ? `conversu.js` : `conversu.${env.env}.js`,
            assetModuleFilename: "assets/[name].[ext]"
        },
        // produção sem source map: embutido, ele levava o conversu.js a 33 MB (6 MB com gzip)
        devtool: argv.mode === 'production' ? false : 'inline-source-map',
        module: {
            rules: [
                {
                    test: /\.css$/,
                    use: ["style-loader", "css-loader"]
                },
                {
                    test: /\.(git|svg|jpg|png)$/,
                    loader: "file-loader",
                    options: {
                        limit: 10000,
                        name: "assets/[name].[ext]"
                    },
                },
                {
                    // novo: sons
                    test: /\.(mp3|wav|ogg)$/i,
                    loader: "file-loader",
                    options: {
                        name: "assets/[name].[ext]"
                    },
                },
                {
                    test: /\.js/,
                    exclude: /node_modules|test/,
                    options: {
                        cacheDirectory: true,
                        presets: [
                            "@babel/preset-env",
                            ["@babel/preset-react", { runtime: "automatic" }]
                        ]
                    },
                    loader: "babel-loader"
                },
                {
                    test: /\.(tsx|ts)?$/,
                    // módulos ES só no build: com CommonJS o webpack não descarta o que não é usado
                    // (os pacotes de ícones entravam inteiros, ~8 MB)
                    use: [{ loader: 'ts-loader', options: { compilerOptions: { module: 'esnext' } } }],
                    exclude: /node_modules|test/,
                },
            ]
        },
        resolve: {
            extensions: [".tsx", ".ts", ".jsx", ".js"]
        },
        optimization: {
            minimize: true,
            minimizer: [new TerserPlugin()]
        },
        plugins: [
            new Dotenv({
                path: `./.env.${env.env}`
            })
        ]
    }
}