const count = ref(0);
const message = ref('');

// watching single source
watch(
    count,
    (nv, ov) => {
        
    }
)

// watching multiple sources
watch(
    [count, message],
    ([newValue, newMessage], [oldValue, oldMessage]) => {

    }
)