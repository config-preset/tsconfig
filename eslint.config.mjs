// eslint.config.js
import antfu from '@antfu/eslint-config'

export default antfu({
    typescript: true,
    stylistic: {
        indent: 4, // 4, or 'tab'
        quotes: 'single', // or 'double'
    },
})
