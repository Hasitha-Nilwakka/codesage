import clsx from 'clsx'

export default function Button({children, mode, size}) {
    return (
        <button className={clsx(
            mode === 'dark' ? 'bg-dark-button text-dark-button-text hover:bg-dark-button-hover' :
                            'bg-light-button text-light-button-text hover:bg-light-button-hover',
            size === 'sm' ? 'px-4 py-2 rounded-lg' : 'px-5 py-3 rounded-xl'
        )}>{
        children}
        </button>
    )
}